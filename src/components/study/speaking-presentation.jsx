'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '../ui/primitives';

function normalizeSentences(rawSentences) {
  if (!Array.isArray(rawSentences)) return [];
  return rawSentences
    .map((item) => {
      if (typeof item === 'string') return { text: item, audioUrl: null, keywords: [] };
      if (item && typeof item.text === 'string') {
        return {
          text: item.text,
          audioUrl: item.audioUrl || null,
          keywords: Array.isArray(item.keywords) ? item.keywords.filter(Boolean) : [],
        };
      }
      return null;
    })
    .filter(Boolean);
}

function renderHighlightedText(text, keywords) {
  if (!keywords || keywords.length === 0) return text;
  const escaped = keywords
    .slice()
    .sort((a, b) => b.length - a.length)
    .map((kw) => kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`(${escaped.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) => {
    const isMatch = keywords.some((kw) => kw.toLowerCase() === part.toLowerCase());
    if (!isMatch) return part;
    return (
      <mark
        key={i}
        style={{
          background: 'rgba(186, 230, 253, 0.6)',
          color: 'inherit',
          padding: '1px 6px',
          borderRadius: '6px',
          borderBottom: '2px solid rgba(2, 132, 199, 0.45)',
        }}
      >
        {part}
      </mark>
    );
  });
}

export function SpeakingPresentation({ presentation }) {
  const sentences = useMemo(() => normalizeSentences(presentation?.sentences), [presentation]);
  const videoUrl = presentation?.videoUrl || null;

  const [selected, setSelected] = useState(() => sentences.map(() => true));
  const [repeatCount, setRepeatCount] = useState(3);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSentence, setActiveSentence] = useState(-1);
  const stopRef = useRef(false);
  const audioRef = useRef(null);

  function stopAudio() {
    stopRef.current = true;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  useEffect(() => {
    stopAudio();
    setIsPlaying(false);
    setActiveSentence(-1);
    setSelected(sentences.map(() => true));
  }, [sentences]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/v1/speaking-repeat')
      .then((res) => (res.ok ? res.json() : null))
      .then((json) => {
        if (!cancelled && json?.data?.repeatCount) {
          setRepeatCount(json.data.repeatCount);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => stopAudio();
  }, []);

  if (!videoUrl && sentences.length === 0) return null;

  function handleRepeatChange(nextCount) {
    setRepeatCount(nextCount);
    fetch('/api/v1/speaking-repeat', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ repeatCount: nextCount }),
    }).catch(() => {});
  }

  function playSentenceOnce(item) {
    return new Promise((resolve) => {
      if (item.audioUrl && typeof Audio !== 'undefined') {
        const audio = new Audio(item.audioUrl);
        audioRef.current = audio;
        audio.onended = () => {
          audioRef.current = null;
          resolve();
        };
        audio.onerror = () => {
          audioRef.current = null;
          resolve();
        };
        audio.play().catch(() => {
          audioRef.current = null;
          resolve();
        });
        return;
      }

      if (typeof window === 'undefined' || !window.speechSynthesis) {
        resolve();
        return;
      }
      const utter = new SpeechSynthesisUtterance(item.text);
      utter.lang = 'en-US';
      utter.rate = 0.95;
      utter.onend = () => resolve();
      utter.onerror = () => resolve();
      window.speechSynthesis.speak(utter);
    });
  }

  async function handlePlay() {
    if (isPlaying) {
      stopAudio();
      setIsPlaying(false);
      setActiveSentence(-1);
      return;
    }

    const indices = sentences.map((_, idx) => idx).filter((idx) => selected[idx]);
    if (indices.length === 0) return;

    stopRef.current = false;
    setIsPlaying(true);

    while (!stopRef.current) {
      for (const idx of indices) {
        for (let r = 0; r < repeatCount; r++) {
          if (stopRef.current) break;
          setActiveSentence(idx);
          await playSentenceOnce(sentences[idx]);
        }
        if (stopRef.current) break;
      }
    }

    setIsPlaying(false);
    setActiveSentence(-1);
  }

  return (
    <section className="study-card speaking-presentation" aria-label="Video và luyện nghe theo câu">
      {videoUrl && (
        <video
          controls
          loop
          preload="metadata"
          src={videoUrl}
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: '16 / 9',
            objectFit: 'cover',
            background: 'transparent',
            borderRadius: '10px',
            marginBottom: '14px',
          }}
        />
      )}

      {sentences.length > 0 && (
        <>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              marginBottom: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <Button
                type="button"
                onClick={handlePlay}
                aria-label={isPlaying ? 'Dừng' : 'Phát'}
                style={{ minWidth: '44px', padding: '8px 12px', fontSize: '18px' }}
              >
                {isPlaying ? '⏹️' : '▶️'}
              </Button>
              <input
                type="checkbox"
                checked={sentences.length > 0 && selected.every(Boolean)}
                onChange={(e) => setSelected(sentences.map(() => e.target.checked))}
                aria-label="Chọn tất cả"
                title="Chọn tất cả"
                style={{
                  width: '22px',
                  height: '22px',
                  cursor: 'pointer',
                  accentColor: 'var(--ink, #111)',
                }}
              />
            </div>

            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontWeight: 700,
                whiteSpace: 'nowrap',
              }}
              title="Số lần lặp mỗi câu"
            >
              <span aria-hidden="true" style={{ fontSize: '18px' }}>
                🔁
              </span>
              <input
                type="number"
                min={1}
                max={10}
                value={repeatCount}
                onChange={(e) => {
                  const val = Math.max(1, Math.min(10, Number(e.target.value) || 1));
                  handleRepeatChange(val);
                }}
                aria-label="Số lần lặp mỗi câu"
                style={{
                  width: '56px',
                  padding: '6px 8px',
                  borderRadius: '8px',
                  border: '2px solid var(--ink, #111)',
                  fontWeight: 700,
                  textAlign: 'center',
                }}
              />
            </label>
          </div>

          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '8px' }}>
            {sentences.map((item, idx) => {
              const isChecked = Boolean(selected[idx]);
              const isCurrent = activeSentence === idx;
              return (
                <li key={idx}>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '12px',
                      padding: '10px 14px',
                      borderRadius: '10px',
                      border: isCurrent
                        ? '2px solid var(--ink, #111)'
                        : '1.5px solid rgba(17, 17, 17, 0.14)',
                      background: isCurrent
                        ? 'var(--accent-soft, #fef08a)'
                        : isChecked
                          ? '#ffffff'
                          : 'rgba(255, 255, 255, 0.45)',
                      boxShadow: isCurrent ? '3px 3px 0 var(--ink, #111)' : 'none',
                      cursor: 'pointer',
                      transition: 'background 0.15s ease, border-color 0.15s ease',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={(e) => {
                        const next = [...selected];
                        next[idx] = e.target.checked;
                        setSelected(next);
                      }}
                      style={{
                        marginTop: '3px',
                        width: '18px',
                        height: '18px',
                        flexShrink: 0,
                        cursor: 'pointer',
                        accentColor: 'var(--ink, #111)',
                      }}
                    />
                    <span
                      style={{
                        lineHeight: 1.5,
                        fontWeight: isCurrent ? 700 : 500,
                        opacity: isChecked || isCurrent ? 1 : 0.65,
                      }}
                    >
                      {renderHighlightedText(item.text, item.keywords)}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </section>
  );
}
