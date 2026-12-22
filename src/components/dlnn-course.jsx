'use client';
import { useCallback, useEffect, useState } from 'react';
import { Button, Status } from './ui/primitives';
import MarkdownWorkspace from './markdown-workspace';
import { readCatalog } from '../services/study-library-client';

export default function DlnnCourse() {
  const [lessons, setLessons] = useState([]);
  const [selected, setSelected] = useState(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      setLessons(await readCatalog('dlnn'));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  if (selected)
    return (
      <main className="foundation-page course-reading">
        <Button
          onClick={() => {
            setSelected(null);
            window.scrollTo({ top: 0, behavior: 'instant' });
          }}
        >
          ← Danh sách bài học
        </Button>
        <h2 className="course-reading-title">
          {selected.label}: {selected.title}
        </h2>
        <MarkdownWorkspace key={selected.id} foundation={selected} />
      </main>
    );
  return (
    <main className="foundation-page">
      <p className="eyebrow">DLNN · DÀNH RIÊNG CHO YENTR</p>
      <h1>Dẫn luận ngôn ngữ</h1>
      <p>Chọn bài học hoặc bộ ôn tập cuối kỳ để luyện tập.</p>
      {busy && <Status>Đang tải danh sách bài học…</Status>}
      {error && (
        <>
          <Status error>{error}</Status>
          <Button onClick={load}>Thử lại</Button>
        </>
      )}
      {!busy &&
        !error &&
        lessons.map((item) => (
          <button
            className="foundation-lesson"
            key={item.id}
            type="button"
            onClick={() => setSelected(item)}
          >
            <span className="foundation-lesson-main">
              <span>
                <strong>{item.label}</strong>
                <br />
                {item.title}
              </span>
            </span>
            <span className="foundation-lesson-arrow" aria-hidden="true">
              ↗
            </span>
          </button>
        ))}
    </main>
  );
}
