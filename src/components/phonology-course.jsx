'use client';
import { useCallback, useEffect, useState } from 'react';
import { Button, Status } from './ui/primitives';
import MarkdownWorkspace from './markdown-workspace';
import LoginView from './auth/login-view';
import useAuth from '../hooks/use-auth';
import { readCatalog, studyRequest } from '../services/study-library-client';
import { formatReviewTime } from '../services/review-time';
import StreakBanner from './study/streak-banner';

async function computeSha256(text) {
  if (typeof crypto !== 'undefined' && crypto?.subtle) {
    const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return null;
}

export default function PhonologyCourse({ onLogout, embedded = false }) {
  const { user, loading, setUser, logout } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const selected = lessons.find((lesson) => lesson.id === selectedId);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [clock, setClock] = useState(0);

  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const catalog = await readCatalog('phonology');
      const catalogWithHash = await Promise.all(
        catalog.map(async (item) => {
          const hash = await computeSha256(item.source.trim());
          const firstLine = item.source.split('\n')[0].replace(/\s+/g, ' ').slice(0, 100);
          return { ...item, hash, prefix: firstLine };
        }),
      );

      let cursor;
      const records = [];
      do {
        const query = new URLSearchParams({
          tool: 'markdown',
          limit: '100',
          ...(cursor ? { cursor } : {}),
        });
        const listing = await studyRequest(`/study-contents?${query}`);
        records.push(...listing.data);
        cursor = listing.meta.page.nextCursor;
      } while (cursor);

      setLessons(
        catalogWithHash.map((item) => {
          const match =
            (item.hash ? records.find((record) => record.sourceHash === item.hash) : null) ||
            records.find(
              (record) => record.title && item.prefix && record.title.startsWith(item.prefix),
            );
          const progress = match?.progress;
          return {
            ...item,
            completedAt: progress?.foundationCompletedAt || null,
            completionHistory: progress?.foundationCompletionHistory || [],
            completionCount:
              progress?.foundationCompletionCount ?? (progress?.foundationCompletedAt ? 1 : 0),
          };
        }),
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }, []);

  useEffect(() => {
    if (user?.username === 'yentr') load();
  }, [user, load]);

  useEffect(() => {
    setClock(Date.now());
    const timer = setInterval(() => setClock(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const selectFromHash = () => {
      setSelectedId(window.location.hash.slice(1));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    selectFromHash();
    window.addEventListener('hashchange', selectFromHash);
    return () => window.removeEventListener('hashchange', selectFromHash);
  }, []);

  if (loading) return <Status>Đang kiểm tra phiên đăng nhập…</Status>;
  if (!user) return <LoginView onLoginSuccess={setUser} />;
  if (user.username !== 'yentr')
    return (
      <main className="foundation-page">
        <Status error>Bạn không có quyền xem mục này.</Status>
        <a className="button" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`}>
          ← Về trang chủ
        </a>
      </main>
    );

  const phases = [
    { phase: 1, title: 'Phần 1: Ngữ âm học, Nguyên âm & Phụ âm (Bài 01–03 + Ôn tập)' },
    { phase: 2, title: 'Phần 2: Âm vị, Âm tiết & Dạng mạnh/yếu (Bài 04–06 + Ôn tập)' },
    { phase: 3, title: 'Phần 3: Lời nói liên tục, Hình thái học & Biến tố (Bài 07–09 + Ôn tập)' },
    {
      phase: 4,
      title: 'Phần 4: Phụ tố phái sinh, Biến thể hình vị & IC Cuts (Bài 10–12 + Ôn tập)',
    },
    { phase: 5, title: 'Phần 5: Phân loại từ & Quá trình cấu tạo từ (Bài 13–14 + Ôn tập)' },
    { phase: 6, title: 'Phần 6: Luyện đề mẫu (10 dạng · 200 câu)' },
  ];

  return (
    <>
      {selected && (
        <main className="foundation-page course-reading">
          <div style={{ marginBottom: 'var(--space-4)' }}>
            <Button onClick={() => (window.location.hash = '')}>← Danh sách bài học</Button>
          </div>
          <h2 className="course-reading-title">{selected.title}</h2>
          <MarkdownWorkspace
            key={selected.id}
            foundation={selected}
            onFoundationComplete={(completedAt, _completionCount, completionHistory) => {
              setClock(Date.now());
              setLessons((current) =>
                current.map((item) =>
                  item.id === selected.id ? { ...item, completedAt, completionHistory } : item,
                ),
              );
            }}
          />
        </main>
      )}

      <main className="foundation-page phonology-overview" hidden={!!selected}>
        {!embedded && (
          <div
            className="course-nav-bar"
            style={{
              display: 'flex',
              gap: '8px',
              marginBottom: '16px',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            <a className="button" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/toeic-600/`}>
              📚 600 từ vựng TOEIC ↗
            </a>
            <Button variant="secondary" onClick={onLogout || logout}>
              Đăng xuất
            </Button>
          </div>
        )}

        <p className="eyebrow">PHONOLOGY & MORPHOLOGY · DÀNH RIÊNG CHO YENTR</p>
        <h1>Âm vị học & Hình thái học</h1>
        <p className="phonology-overview-description">
          14 bài học cốt lõi về ngữ âm học, âm vị học và hình thái học tiếng Anh kèm 5 bài ôn tập
          tổng hợp và quiz tương tác.
        </p>
        {!busy && !error && <StreakBanner lessons={lessons} clock={clock} />}

        {busy && <Status>Đang tải danh sách bài học…</Status>}
        {error && (
          <>
            <Status error>{error}</Status>
            <Button onClick={load}>Thử lại</Button>
          </>
        )}

        {!busy &&
          !error &&
          phases.map(({ phase, title }) => {
            const phaseLessons = lessons.filter((item) => item.phase === phase);
            if (!phaseLessons.length) return null;

            const ordered = [...phaseLessons].sort((a, b) =>
              !a.completedAt
                ? b.completedAt
                  ? -1
                  : 0
                : !b.completedAt
                  ? 1
                  : a.completedAt.localeCompare(b.completedAt),
            );

            const completedCount = phaseLessons.filter((l) => l.completedAt).length;

            return (
              <details className="foundation-phase" key={phase}>
                <summary className="foundation-phase-toggle">
                  <span>{title}</span>
                  <span className="phonology-phase-progress">
                    {completedCount}/{phaseLessons.length}
                  </span>
                  <span className="foundation-phase-icon" aria-hidden="true" />
                </summary>
                {ordered.map((item) => (
                  <button
                    key={item.id}
                    className="foundation-lesson"
                    type="button"
                    onClick={() => (window.location.hash = item.id)}
                  >
                    <span className="foundation-lesson-main">
                      <span
                        className={`foundation-status ${item.completedAt ? 'is-complete' : ''}`}
                        role="img"
                        aria-label={item.completedAt ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
                      >
                        {item.completedAt && <span aria-hidden="true">✓</span>}
                      </span>
                      <span>
                        <strong>Bài {String(item.order).padStart(2, '0')}</strong>
                        <br />
                        {item.title}
                        {item.completedAt && (
                          <time className="foundation-completed-time" dateTime={item.completedAt}>
                            {formatReviewTime(item.completedAt, clock)}
                          </time>
                        )}
                      </span>
                    </span>
                    <span className="foundation-lesson-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </button>
                ))}
              </details>
            );
          })}
      </main>
    </>
  );
}
