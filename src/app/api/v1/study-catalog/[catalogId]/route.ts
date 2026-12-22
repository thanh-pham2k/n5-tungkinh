import {
  CatalogKey,
  SaveBasePrompts,
  SaveTabConfig,
} from '../../../../../contracts/study-contract';
import { owner, http, readBody } from '../../../../../modules/study/http';
import { StudyError } from '../../../../../modules/study/errors';
import { NextRequest } from 'next/server';
import { studyService } from '../../../../../modules/study/service';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
function assertVisualSamplesAllowed(data: any, currentUser: string) {
  const allowed =
    data &&
    typeof data === 'object' &&
    data.enabled === true &&
    Array.isArray(data.allowedUsers) &&
    data.allowedUsers.includes(currentUser);
  if (!allowed) throw new StudyError(403, 'forbidden', 'Bạn không có quyền xem mục này.');
}
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ catalogId: string }> },
) {
  return http(async () => {
    const id = CatalogKey.parse((await context.params).catalogId);
    if (['eviu', 'reading-practice'].includes(id) && owner(request) !== 'thanhpv')
      throw new StudyError(403, 'forbidden', 'Bạn không có quyền xem mục này.');
    if (['french', 'french-taxi', 'phonology', 'dlnn'].includes(id) && owner(request) !== 'yentr')
      throw new StudyError(403, 'forbidden', 'Bạn không có quyền xem mục này.');
    const data = await studyService().catalog(id);
    if (id === 'visual-samples') assertVisualSamplesAllowed(data, owner(request));
    if (id === 'tab-config') {
      const currentUser = owner(request);
      const userConfig =
        data && typeof data === 'object' && 'users' in data && data.users?.[currentUser]
          ? data.users[currentUser]
          : { tools: [], courses: [] };
      return { data: userConfig };
    }
    return { data };
  });
}
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ catalogId: string }> },
) {
  return http(async () => {
    const id = CatalogKey.parse((await context.params).catalogId);
    const currentUser = owner(request);
    if (id === 'tab-config') {
      const input = SaveTabConfig.parse(await readBody(request));
      let existing: { users?: Record<string, unknown> } = { users: {} };
      try {
        const stored = await studyService().catalog(id);
        if (stored && typeof stored === 'object')
          existing = stored as { users?: Record<string, unknown> };
      } catch {}
      const next = {
        ...existing,
        users: {
          ...(existing.users && typeof existing.users === 'object' ? existing.users : {}),
          [currentUser]: input,
        },
      };
      await studyService().updateCatalog(id, next);
      return { data: input };
    }
    if (id !== 'visual-samples')
      throw new StudyError(403, 'forbidden', 'Không hỗ trợ cập nhật danh mục này.');
    const input = SaveBasePrompts.parse(await readBody(request));
    const existing = await studyService().catalog(id);
    assertVisualSamplesAllowed(existing, currentUser);
    const ids = new Set<string>();
    for (const item of input.basePrompts) {
      if (ids.has(item.id))
        throw new StudyError(422, 'validation_error', `ID prompt bị trùng: ${item.id}.`);
      ids.add(item.id);
    }
    const next = { ...existing, basePrompts: input.basePrompts };
    return { data: await studyService().updateCatalog(id, next) };
  });
}
