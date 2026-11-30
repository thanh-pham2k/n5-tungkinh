import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { StudyError } from '../../../../modules/study/errors';
import { SESSION_COOKIE, http, owner, readBody } from '../../../../modules/study/http';
import { studyService } from '../../../../modules/study/service';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const SpeakingRepeatPreference = z.object({
  repeatCount: z.number().int().min(1).max(10),
});

const DEFAULT_REPEAT_COUNT = 3;

function preferenceKey(request: NextRequest) {
  const username = owner(request);
  const session = z.uuid().safeParse(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session.success)
    throw new StudyError(400, 'invalid_request', 'Phiên trình duyệt chưa sẵn sàng.');
  return `speaking-repeat:${username}:${session.data}`;
}

export function GET(request: NextRequest) {
  return http(async () => {
    const preference = await studyService().readMarkdownTheme(preferenceKey(request));
    const parsed = SpeakingRepeatPreference.safeParse(preference);
    return { data: parsed.success ? parsed.data : { repeatCount: DEFAULT_REPEAT_COUNT } };
  });
}

export function PUT(request: NextRequest) {
  return http(async () => {
    const key = preferenceKey(request);
    const preference = SpeakingRepeatPreference.parse(await readBody(request, 1024));
    await studyService().saveMarkdownTheme(key, preference as unknown as { theme: string });
    return { data: preference };
  });
}
