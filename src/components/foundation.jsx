'use client';
import { useCallback, useEffect, useState } from 'react';
import { Button, Status } from './ui/primitives';
import MarkdownWorkspace from './markdown-workspace';
import LoginView from './auth/login-view';
import useAuth from '../hooks/use-auth';
import { readCatalog, studyRequest } from '../services/study-library-client';
import { formatReviewTime } from '../services/review-time';
import { EVIU_PHASES, eviuPosition } from '../services/eviu-layout';
import StreakBanner from './study/streak-banner';
import { SpeakingPresentation } from './study/speaking-presentation';

function normalizeCatalog(catalog) {
  if (typeof catalog === 'string') {
    return [
      { id: 'lesson-01', title: 'The Complete Sentence', label: 'Lesson 1', source: catalog },
    ];
  }
  if (
    !Array.isArray(catalog) ||
    catalog.some((item) => !item.id || !item.title || !item.label || !item.source)
  ) {
    throw new Error('Danh mục English Foundation không hợp lệ.');
  }
  return catalog;
}

async function computeSha256(text) {
  if (typeof crypto !== 'undefined' && crypto?.subtle) {
    const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return null;
}

export default function Foundation({ eviu = false }) {
  const { user, loading, setUser } = useAuth();
  const [selectedId, setSelectedId] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(true);
  const [clock, setClock] = useState(0);
  const routePath = `${process.env.NEXT_PUBLIC_BASE_PATH || ''}/${eviu ? 'eviu' : 'foundation'}/`;
  const lessonHref = (id) => `${routePath}?lesson=${encodeURIComponent(id)}`;
  const selectedIndex = lessons.findIndex((item) => item.id === selectedId);
  const selected = selectedIndex >= 0 ? lessons[selectedIndex] : null;
  const prevLesson = selectedIndex > 0 ? lessons[selectedIndex - 1] : null;
  const nextLesson =
    selectedIndex >= 0 && selectedIndex < lessons.length - 1 ? lessons[selectedIndex + 1] : null;
  const selectLesson = (item) => {
    window.history.pushState(null, '', `${routePath}?lesson=${encodeURIComponent(item.id)}`);
    setSelectedId(item.id);
  };
  const load = useCallback(async () => {
    setBusy(true);
    setError('');
    try {
      const catalog = normalizeCatalog(await readCatalog(eviu ? 'eviu' : 'english-foundation'));
      const catalogWithHash = await Promise.all(
        catalog.map(async (item) => {
          const hash = await computeSha256(item.source.trim());
          const title = item.source.split('\n')[0].replace(/\s+/g, ' ').slice(0, 100);
          return { ...item, hash, prefix: title };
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
            (!eviu &&
              records.find(
                (record) => record.title && item.prefix && record.title.startsWith(item.prefix),
              ));
          const progress = match?.progress;
          return {
            ...item,
            ...(eviu ? eviuPosition(item.id) : {}),
            completedAt: progress?.foundationCompletedAt || null,
            completionHistory: progress?.foundationCompletionHistory || [],
            completionCount:
              progress?.foundationCompletionCount ?? (progress?.foundationCompletedAt ? 1 : 0),
          };
        }),
      );
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, [eviu]);
  useEffect(() => {
    if (user && (!eviu || user.username === 'thanhpv')) load();
  }, [user, load, eviu]);
  useEffect(() => {
    setClock(Date.now());
    const timer = setInterval(() => setClock(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    const syncFromUrl = () => {
      setSelectedId(new URLSearchParams(window.location.search).get('lesson'));
    };
    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);
  const ordered = [...lessons].sort((a, b) => {
    if (!a.completedAt) return b.completedAt ? -1 : 0;
    if (!b.completedAt) return 1;
    return a.completedAt.localeCompare(b.completedAt);
  });
  const latest = lessons.reduce((current, item) => {
    const time = Date.parse(item.completedAt);
    return Number.isNaN(time) || (current && time <= Date.parse(current.completedAt))
      ? current
      : item;
  }, null);
  if (loading) return <Status>Đang kiểm tra phiên đăng nhập…</Status>;
  if (!user) return <LoginView onLoginSuccess={setUser} />;
  if (eviu && user.username !== 'thanhpv')
    return <Status error>Bạn không có quyền xem mục này.</Status>;
  return (
    <>
      {selected && (
        <div className="foundation-page course-reading">
          <Button
            onClick={() => {
              window.history.pushState(null, '', routePath);
              setSelectedId(null);
              window.scrollTo({ top: 0, behavior: 'instant' });
            }}
          >
            ← Danh sách bài học
          </Button>
          <h2 className="course-reading-title">{selected.title}</h2>
          {selected.presentation && <SpeakingPresentation presentation={selected.presentation} />}
          <MarkdownWorkspace
            key={selected.id}
            foundation={selected}
            repeatCompletion
            onPrevLesson={prevLesson ? () => selectLesson(prevLesson) : null}
            onNextLesson={nextLesson ? () => selectLesson(nextLesson) : null}
            onFoundationComplete={(completedAt, completionCount, completionHistory) => {
              setClock(Date.now());
              setLessons((current) =>
                current.map((item) =>
                  item.id === selected.id
                    ? { ...item, completedAt, completionCount, completionHistory }
                    : item,
                ),
              );
            }}
          />
        </div>
      )}
      <main className="foundation-page" hidden={!!selected}>
        <a className="button" href={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/`}>
          ← Công cụ học
        </a>
        <p className="eyebrow">{eviu ? 'EVIU' : 'ENGLISH FOUNDATION'}</p>
        <h1>{eviu ? 'English Vocab In Use' : 'English Foundation'}</h1>
        <p>
          {eviu
            ? 'Học và ôn từ vựng theo lộ trình 41 unit.'
            : 'Học cách xây câu và sử dụng tiếng Anh trong đời sống.'}
        </p>
        {!busy && !error && <StreakBanner lessons={lessons} clock={clock} />}
        {(eviu
          ? EVIU_PHASES
          : [
              {
                phase: 1,
                title: 'Build Sentences',
                startModule: 1,
                names: ['Basic Sentence Structure', 'Nouns & Pronouns', 'Be', 'Present Simple'],
              },
              {
                phase: 2,
                title: 'Talk About Life',
                startModule: 5,
                names: [
                  'Questions',
                  'Present Continuous',
                  'Ability & Preference',
                  'Past Simple',
                  'Future',
                  'Modal Basics',
                  { module: 'extra', eyebrow: 'EXTRA', name: 'Speaking Presentation' },
                ],
              },
              {
                phase: 3,
                title: 'Expand Ideas',
                startModule: 11,
                names: [
                  'Adjectives & Adverbs',
                  'Prepositions',
                  'Countable / Uncountable',
                  'Comparisons',
                  'Linking Ideas',
                  'Present Perfect',
                  'Basic Complex Sentences',
                ],
              },
              {
                phase: 4,
                title: 'Use English',
                startModule: 18,
                names: [
                  'Vocabulary System',
                  'Pronunciation Foundation',
                  'Listening Foundation',
                  'Reading Foundation',
                  'Writing Foundation',
                  'Speaking Foundation',
                  'Foundation Review',
                ],
              },
            ]
        ).map(({ phase, title, startModule, names }) => (
          <details className="foundation-phase" key={phase}>
            <summary className="foundation-phase-toggle">
              <span>
                <span>
                  Phase {phase} — {title}
                </span>
                {(latest?.phase || 1) === phase && latest && (
                  <span className="foundation-latest">Bài gần nhất</span>
                )}
              </span>
              <span className="foundation-phase-icon" aria-hidden="true" />
            </summary>
            {names.map((entry, index) => {
              const module = typeof entry === 'string' ? index + startModule : entry.module;
              const eyebrow = typeof entry === 'string' ? `MODULE ${module}` : entry.eyebrow;
              const name = typeof entry === 'string' ? entry : entry.name;
              return (
                <details className="foundation-module" key={module}>
                  <summary className="foundation-module-toggle">
                    <span>
                      <span className="eyebrow">{eyebrow}</span>
                      <span className="foundation-module-name">{name}</span>
                      {latest &&
                        (latest.phase || 1) === phase &&
                        (latest.module || 1) === module && (
                          <span className="foundation-latest">Bài gần nhất</span>
                        )}
                    </span>
                    <span className="foundation-phase-icon" aria-hidden="true" />
                  </summary>
                  <div className="foundation-module-content">
                    {busy && <Status>Đang tải bài học…</Status>}
                    <Status error>{error}</Status>
                    {error && <Button onClick={load}>Thử lại</Button>}
                    {ordered
                      .filter(
                        (item) => (item.phase || 1) === phase && (item.module || 1) === module,
                      )
                      .map((item) => (
                        <a
                          key={item.id}
                          className={`foundation-lesson ${latest?.id === item.id ? 'is-latest' : ''}`}
                          href={lessonHref(item.id)}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
                              return;
                            e.preventDefault();
                            window.history.pushState(null, '', lessonHref(item.id));
                            setSelectedId(item.id);
                            window.scrollTo({ top: 0, behavior: 'instant' });
                          }}
                        >
                          <span className="foundation-lesson-main">
                            <span
                              className={`foundation-status ${item.completedAt ? 'is-complete' : ''}`}
                              role="img"
                              aria-label={item.completedAt ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
                              title={item.completedAt ? 'Đã hoàn thành' : 'Chưa hoàn thành'}
                            >
                              {item.completedAt && <span aria-hidden="true">✓</span>}
                            </span>
                            <span>
                              <strong>{item.label}</strong>
                              <br />
                              {item.title}
                              {latest?.id === item.id && (
                                <span className="foundation-latest">Bài gần nhất</span>
                              )}
                              {item.completedAt && !Number.isNaN(Date.parse(item.completedAt)) && (
                                <time
                                  className="foundation-completed-time"
                                  dateTime={item.completedAt}
                                >
                                  {formatReviewTime(item.completedAt, clock)}
                                </time>
                              )}
                              {item.completedAt && <span>Đã làm {item.completionCount} lần</span>}
                            </span>
                          </span>
                          <span className="foundation-lesson-arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      ))}
                  </div>
                </details>
              );
            })}
          </details>
        ))}
      </main>
    </>
  );
}
