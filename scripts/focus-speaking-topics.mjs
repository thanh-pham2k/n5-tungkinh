import { readFile, writeFile } from 'node:fs/promises';
import { createClient } from '@libsql/client';

const q = (id, part, text, points) => (points ? { id, part, text, points } : { id, part, text });

const speaking = [
  {
    topic: 'Work & Daily Responsibilities — Công việc, trách nhiệm',
    date: '20%',
    questions: [
      q('SP-1-P1-1', 1, 'What do you do, and what are you responsible for at work?'),
      q('SP-1-P1-2', 1, 'What does a typical working day look like for you?'),
      q('SP-1-P1-3', 1, 'Which daily tasks take most of your time?'),
      q('SP-1-P1-4', 1, 'Which part of your job do you find most useful?'),
      q('SP-1-P2-1', 2, 'Describe a responsibility you handle regularly at work.', [
        'what the responsibility is',
        'how often you do it',
        'what steps you follow',
        'why it matters to your team',
      ]),
      q('SP-1-P3-1', 3, 'Why do some daily tasks feel more important than others?'),
      q('SP-1-P3-2', 3, 'How can people stay focused when the day is full of small tasks?'),
      q('SP-1-P3-3', 3, 'Should employees have more freedom to organise their own day?'),
    ],
  },
  {
    topic: 'Projects & Technical Experience — Dự án và kinh nghiệm',
    date: '30%',
    questions: [
      q('SP-2-P1-1', 1, 'What kind of projects do you usually work on?'),
      q('SP-2-P1-2', 1, 'Which technologies do you use most often, and why?'),
      q('SP-2-P1-3', 1, 'How do you explain a technical project to someone outside your team?'),
      q('SP-2-P1-4', 1, 'What experience has helped you most in your current work?'),
      q('SP-2-P1-5', 1, 'How do you decide the structure of a system you are building?'),
      q('SP-2-P1-6', 1, 'What do you enjoy about working on a technical project?'),
      q('SP-2-P2-1', 2, 'Describe a project you contributed to.', [
        'what the project was',
        'what your role was',
        'which technologies or architecture you used',
        'what you learned from the experience',
      ]),
      q('SP-2-P2-2', 2, 'Describe a technical decision you made on a project.', [
        'what the decision was',
        'what options you considered',
        'why you chose that approach',
        'what the result was',
      ]),
      q('SP-2-P3-1', 3, 'What makes a technical project succeed or fail?'),
      q(
        'SP-2-P3-2',
        3,
        'How important is it to understand the architecture, not only your own tasks?',
      ),
      q(
        'SP-2-P3-3',
        3,
        'Why do teams sometimes choose a simple design instead of a new technology?',
      ),
      q('SP-2-P3-4', 3, 'How should people describe their technical experience in a clear way?'),
    ],
  },
  {
    topic: 'Communication & Teamwork — Họp và làm rõ yêu cầu',
    date: '20%',
    questions: [
      q('SP-3-P1-1', 1, 'How often do you join meetings, and what are they usually for?'),
      q('SP-3-P1-2', 1, 'How do you make sure you understand a requirement before you start?'),
      q('SP-3-P1-3', 1, 'How do you share progress or a short report with your colleagues?'),
      q(
        'SP-3-P1-4',
        1,
        'Do you prefer a message or a meeting when something needs to be clarified?',
      ),
      q('SP-3-P2-1', 2, 'Describe a time you clarified a requirement with a colleague.', [
        'what was unclear',
        'who you spoke to',
        'what you asked or explained',
        'how the conversation helped the work',
      ]),
      q('SP-3-P3-1', 3, 'Why do work meetings sometimes fail to produce a clear result?'),
      q('SP-3-P3-2', 3, 'How can a short report help a team more than a long meeting?'),
      q(
        'SP-3-P3-3',
        3,
        'What makes communication between technical and non-technical colleagues difficult?',
      ),
    ],
  },
  {
    topic: 'Problem Solving & Challenges — Xử lý vấn đề, bài học',
    date: '20%',
    questions: [
      q('SP-4-P1-1', 1, 'What kind of problems do you usually solve at work?'),
      q('SP-4-P1-2', 1, 'How do you start when something is not working?'),
      q('SP-4-P1-3', 1, 'Can you describe a mistake that taught you something useful?'),
      q('SP-4-P1-4', 1, 'How do you stay calm when a problem is urgent?'),
      q('SP-4-P2-1', 2, 'Describe a difficult problem you solved.', [
        'what the problem was',
        'how you investigated it',
        'what you changed',
        'what you learned',
      ]),
      q(
        'SP-4-P3-1',
        3,
        'Why is finding the cause of a bug sometimes harder than writing new code?',
      ),
      q('SP-4-P3-2', 3, 'Should people talk openly about mistakes at work?'),
      q('SP-4-P3-3', 3, 'How can a team learn from a problem instead of only fixing it?'),
    ],
  },
  {
    topic: 'Interview & Career — Giới thiệu bản thân, mục tiêu',
    date: '10%',
    questions: [
      q('SP-5-P1-1', 1, 'How would you introduce yourself in a job interview?'),
      q('SP-5-P1-2', 1, 'What is one strength that helps you at work?'),
      q('SP-5-P1-3', 1, 'What is a weakness you are trying to improve?'),
      q('SP-5-P1-4', 1, 'What are your career goals for the next few years?'),
      q('SP-5-P1-5', 1, 'How would you talk about salary expectations in an interview?'),
      q('SP-5-P2-1', 2, 'Describe the career you want to build.', [
        'what kind of work you want',
        'what you are already good at',
        'what you still need to improve',
        'how you would explain your goals and expectations',
      ]),
    ],
  },
];

function markdown(topics) {
  const lines = [
    '# Speaking — 5 chủ đề trọng tâm',
    '',
    'Năm mục cho công việc, thay cho lịch 26 chủ đề IELTS. Thời gian là phần luyện gợi ý: Work 20%, Projects 30%, Communication 20%, Problem Solving 20%, Interview 10%.',
    '',
    'Cách luyện: Part 1 trả lời trực tiếp rồi thêm lý do hoặc ví dụ. Part 2 lập ý trong một phút và nói 1–2 phút. Part 3 nêu quan điểm và giải thích.',
    '',
  ];
  for (const topic of topics) {
    lines.push(`## ${topic.date} · ${topic.topic}`, '');
    for (const question of topic.questions) {
      lines.push(`### ${question.id} · Part ${question.part}`, '', question.text, '');
      if (question.points) {
        for (const point of question.points) lines.push(`- ${point}`);
        lines.push('');
      }
    }
  }
  return lines.join('\n');
}

const expectedHost = process.argv[2];
const url = process.env.TURSO_DATABASE_URL;
if (
  !url ||
  !expectedHost ||
  new URL(url).hostname !== expectedHost ||
  !process.env.TURSO_AUTH_TOKEN
) {
  throw new Error('Seed target must explicitly match TURSO_DATABASE_URL hostname.');
}

const db = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
try {
  const stored = await db.execute({
    sql: 'SELECT payload_json FROM study_catalog WHERE id = ?',
    args: ['ielts'],
  });
  const original = String(stored.rows[0]?.payload_json || '');
  if (!original) throw new Error('IELTS catalog is missing.');
  const catalog = JSON.parse(original);
  const presentation = catalog.speaking
    ?.map((topic) => topic.presentation)
    .find((item) => item?.videoUrl === '/media/speaking/work-and-my-career.webm');
  if (!presentation)
    throw new Error('Work presentation video is missing; refusing to replace speaking.');
  const presentations = new Map(
    catalog.speaking
      .filter((topic) => topic.presentation)
      .map((topic) => [topic.topic, topic.presentation]),
  );
  const nextSpeaking = speaking.map((topic) =>
    presentations.has(topic.topic)
      ? { ...topic, presentation: presentations.get(topic.topic) }
      : topic,
  );
  for (const [key, value] of Object.entries(catalog)) {
    if (key !== 'speaking' && value == null) throw new Error(`Catalog key ${key} is empty.`);
  }
  catalog.speaking = nextSpeaking;
  const nextPayload = JSON.stringify(catalog);
  const parsed = JSON.parse(nextPayload);
  for (const key of Object.keys(JSON.parse(original))) {
    if (key === 'speaking') continue;
    if (JSON.stringify(parsed[key]) !== JSON.stringify(JSON.parse(original)[key]))
      throw new Error(`Refusing to change catalog key ${key}.`);
  }
  if (parsed.speaking.length !== 5) throw new Error('Expected 5 speaking topics.');
  const updated = await db.execute({
    sql: 'UPDATE study_catalog SET payload_json = ?, updated_at = ? WHERE id = ? AND payload_json = ?',
    args: [nextPayload, new Date().toISOString(), 'ielts', original],
  });
  if (updated.rowsAffected !== 1)
    throw new Error('IELTS catalog changed during update; refusing to overwrite.');

  const practicePath = 'docs/ielts/practice-data.js';
  const practice = await readFile(practicePath, 'utf8');
  const start = practice.indexOf('  "speaking": ');
  const end = practice.indexOf('  "instant-vocab": ');
  if (start < 0 || end < start) throw new Error('Could not locate the speaking block.');
  const block =
    '  "speaking": ' + JSON.stringify(nextSpeaking, null, 2).replace(/\n/g, '\n  ') + ',\n';
  await writeFile(practicePath, practice.slice(0, start) + block + practice.slice(end));
  await writeFile('docs/ielts/speaking/Speaking_Questions.md', markdown(nextSpeaking));
  console.log(
    `Speaking catalog now has 5 topics (${nextSpeaking.reduce((sum, topic) => sum + topic.questions.length, 0)} questions). Work video kept.`,
  );
} finally {
  db.close();
}
