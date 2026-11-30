'use client';
import { useEffect, useState } from 'react';
import useStudyLibrary from '../../hooks/use-study-library';
import SavedLessons from './saved-lessons';
import usePracticeData from '../../hooks/use-practice-data';
import { Button, EmptyState, RubyText, Status } from '../ui/primitives';
import { SpeakingPresentation } from './speaking-presentation';
export function SentenceStructures({ onPractice, active }) {
  const library = useStudyLibrary('structures');
  const [restored, setRestored] = useState(null),
    [practiceError, setPracticeError] = useState('');
  const { data, error } = usePracticeData(active);
  const [index, setIndex] = useState(0);
  const topics = data?.structures || [],
    topic = restored || topics[index];
  useEffect(() => {
    if (active && topic && !restored) library.save(JSON.stringify(topic), 'en').catch(() => {});
  }, [active, topic, restored]);
  return (
    <div className="study-panel">
      <SavedLessons
        tool="structures"
        onLoad={(record) => {
          library.restore(record);
          setRestored(record.parsed);
        }}
      />
      <Status error>{library.error || practiceError}</Status>
      <p className="intro">
        Mẫu câu dùng lại được. Đọc một mẫu, rồi luyện 5 câu của riêng chủ đề đó.
      </p>
      <Status error>{error}</Status>
      <label className="field">
        Chủ đề
        <select
          value={index}
          onChange={(e) => {
            setRestored(null);
            setIndex(Number(e.target.value));
          }}
        >
          {topics.map((topic, index) => (
            <option key={index} value={index}>
              {topic.topic}
            </option>
          ))}
        </select>
      </label>
      {!data && !error && <Status>Đang tải cấu trúc câu…</Status>}
      <div className="reference-list">
        {topic?.items.map((item, index) => (
          <article className="study-card" key={`${topic.topic}:${index}`}>
            <span className="eyebrow">{item.purpose}</span>
            <h2 className="structure-pattern">{item.pattern}</h2>
            <p>{item.example}</p>
            <p className="muted">{item.meaning}</p>
            <Button
              variant="primary"
              disabled={item.exercises?.length !== 5}
              onClick={async () => {
                try {
                  await onPractice(item.exercises);
                  setPracticeError('');
                } catch (error) {
                  setPracticeError(error.message);
                }
              }}
            >
              Luyện 5 câu →
            </Button>
          </article>
        ))}
      </div>
      <details className="more-actions">
        <summary>Ký hiệu trong mẫu câu</summary>
        <p>
          S: chủ ngữ · V: động từ · clause: mệnh đề · noun: danh từ · V-ing: dạng -ing. Sau
          can/could/should/will dùng động từ nguyên mẫu.
        </p>
      </details>
    </div>
  );
}
const WORK_PRESENTATION_FALLBACK = {
  videoUrl: '/media/speaking/work-and-my-career.webm',
  sentences: [
    {
      text: "Today, I'd like to talk about my job, my experience, and my future career goals.",
      audioUrl: '/media/speaking/work-and-my-career/s01.wav',
    },
    {
      text: 'I work as a software engineer.',
      audioUrl: '/media/speaking/work-and-my-career/s02.wav',
    },
    {
      text: 'Every day, I write code, fix bugs, and discuss technical problems with my colleagues.',
      audioUrl: '/media/speaking/work-and-my-career/s03.wav',
    },
    {
      text: 'What I enjoy most is solving problems because it helps me learn new things.',
      audioUrl: '/media/speaking/work-and-my-career/s04.wav',
    },
    {
      text: 'When I started my career, I mainly handled simple tasks.',
      audioUrl: '/media/speaking/work-and-my-career/s05.wav',
    },
    {
      text: 'Now, I work on more complex systems.',
      audioUrl: '/media/speaking/work-and-my-career/s06.wav',
    },
    {
      text: 'One of my achievements was developing a new feature for a business application.',
      audioUrl: '/media/speaking/work-and-my-career/s07.wav',
    },
    {
      text: 'This experience taught me the importance of teamwork and communication.',
      audioUrl: '/media/speaking/work-and-my-career/s08.wav',
    },
    {
      text: 'I value job security and career growth more than a high salary alone.',
      audioUrl: '/media/speaking/work-and-my-career/s09.wav',
    },
    {
      text: 'I believe AI will change the way we work, so continuous learning is essential.',
      audioUrl: '/media/speaking/work-and-my-career/s10.wav',
    },
    {
      text: 'My goal is to become a senior software engineer and build useful products.',
      audioUrl: '/media/speaking/work-and-my-career/s11.wav',
    },
    {
      text: 'Overall, I enjoy my career and want to keep improving my skills.',
      audioUrl: '/media/speaking/work-and-my-career/s12.wav',
    },
  ],
};

export function SpeakingQuestions({ active }) {
  const library = useStudyLibrary('speaking');
  const [restored, setRestored] = useState(null);
  const { data, error } = usePracticeData(active);
  const [index, setIndex] = useState(0),
    [part, setPart] = useState('');
  const topics = data?.speaking || [],
    topic = restored || topics[index],
    activePresentation =
      topic?.presentation || (/work/i.test(topic?.topic || '') ? WORK_PRESENTATION_FALLBACK : null),
    questions =
      topic?.questions.filter((question) => !part || String(question.part) === part) || [];
  useEffect(() => {
    if (active && topic && !restored) library.save(JSON.stringify(topic), 'en').catch(() => {});
  }, [active, topic, restored]);
  return (
    <div className="study-panel">
      <SavedLessons
        tool="speaking"
        onLoad={(record) => {
          library.restore(record);
          setRestored(record.parsed);
        }}
      />
      <Status error>{library.error}</Status>
      <p className="intro">
        Chọn một chủ đề và luyện nói thành tiếng. Bộ câu hỏi tự biên soạn để luyện tập.
      </p>
      <Status error>{error}</Status>
      <div className="filter-grid">
        <label className="field">
          Chủ đề · ngày học
          <select
            value={index}
            onChange={(e) => {
              setRestored(null);
              setIndex(Number(e.target.value));
            }}
          >
            {topics.map((topic, index) => (
              <option value={index} key={index}>
                {topic.date} · {topic.topic}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Phần thi
          <select value={part} onChange={(e) => setPart(e.target.value)}>
            <option value="">Tất cả phần</option>
            <option value="1">Part 1 · Cá nhân</option>
            <option value="2">Part 2 · Cue card</option>
            <option value="3">Part 3 · Thảo luận</option>
          </select>
        </label>
      </div>
      {!data && !error ? (
        <Status>Đang tải câu hỏi…</Status>
      ) : (
        <p className="helper">
          {questions.length} mục · {topic?.topic}
        </p>
      )}
      <details className="more-actions">
        <summary>Cách luyện từng Part</summary>
        <p>
          Part 1: trả lời, nêu lý do và ví dụ. Part 2: chuẩn bị 1 phút, nói 1–2 phút theo gợi ý.
          Part 3: nêu quan điểm và giải thích ở mức xã hội.
        </p>
      </details>
      <SpeakingPresentation presentation={activePresentation} />
      {!activePresentation && (
        <div className="reference-list">
          {questions.map((question) => (
            <article className="study-card speaking-card" key={question.id}>
              <span className="badge">Part {question.part}</span>
              <h2>{question.text}</h2>
              {question.points && (
                <div className="cue-points">
                  <strong>You should say:</strong>
                  <ul>
                    {question.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
      {data && !questions.length && (
        <EmptyState title="Chưa có câu hỏi phù hợp.">
          Thử chọn phần thi hoặc chủ đề khác.
        </EmptyState>
      )}
    </div>
  );
}
