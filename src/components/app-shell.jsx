'use client';
import { useEffect, useState } from 'react';
import { Button, Dialog, Status } from './ui/primitives';
import { KotobaBrandMark } from './ui/cozy-illustrations';
import useAuth from '../hooks/use-auth';
import LoginView from './auth/login-view';
import { TOOLS } from './study-tools';
import { readCatalog, saveTabConfig } from '../services/study-library-client';
import { resolveVisibleTabs } from '../services/tab-config';
import {
  COZY_THEMES,
  DEFAULT_COZY_THEME,
  applyCozyTheme,
  readStoredCozyTheme,
} from '../services/cozy-themes';

export default function AppShell({
  currentTab,
  onLogout,
  onToolSelect,
  focus = false,
  contextGroup,
  contextLabel,
  headerActions,
  children,
}) {
  const { user, loading, setUser, logout } = useAuth();
  const [menu, setMenu] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [visualTabs, setVisualTabs] = useState([]);
  const [visualSamplesStatus, setVisualSamplesStatus] = useState('loading');
  const [tabConfig, setTabConfig] = useState(null);
  const [themeOpen, setThemeOpen] = useState(false);
  const [cozyTheme, setCozyTheme] = useState(DEFAULT_COZY_THEME);
  const [menuConfigOpen, setMenuConfigOpen] = useState(false);
  const [draftTools, setDraftTools] = useState({});
  const [draftCourses, setDraftCourses] = useState({});
  const [savingMenuConfig, setSavingMenuConfig] = useState(false);
  const [menuConfigError, setMenuConfigError] = useState('');

  useEffect(() => {
    setCozyTheme(applyCozyTheme(readStoredCozyTheme()));
    try {
      if (localStorage.getItem('kotoba_sidebar_collapsed') === 'true') {
        setCollapsed(true);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (!user) {
      setVisualTabs([]);
      setVisualSamplesStatus('loading');
      return;
    }
    let active = true;
    setVisualSamplesStatus('loading');
    readCatalog('visual-samples')
      .then((config) => {
        if (!active) return;
        if (config?.enabled && config?.tab?.id && config?.tab?.href) {
          const nextTabs = [
            [
              config.tab.id,
              config.tab.icon || '❖',
              config.tab.label || 'Visual Samples',
              config.tab.href,
            ],
          ];
          if (config?.promptTab?.id && config?.promptTab?.href) {
            nextTabs.push([
              config.promptTab.id,
              config.promptTab.icon || '✦',
              config.promptTab.label || 'Base Prompt',
              config.promptTab.href,
            ]);
          }
          setVisualTabs(nextTabs);
          setVisualSamplesStatus('allowed');
        } else {
          setVisualTabs([]);
          setVisualSamplesStatus('denied');
        }
      })
      .catch(() => {
        if (!active) return;
        setVisualTabs([]);
        setVisualSamplesStatus('denied');
      });
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    if (!user) {
      setTabConfig(null);
      return;
    }
    let active = true;
    readCatalog('tab-config')
      .then((config) => {
        if (!active) return;
        setTabConfig(config && typeof config === 'object' ? config : null);
      })
      .catch(() => {
        if (!active) return;
        setTabConfig(null);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const toggleSidebar = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('kotoba_sidebar_collapsed', String(next));
      } catch {}
      return next;
    });
  };

  const baseLinks =
    user?.username === 'yentr'
      ? [
          ['toeic', '📚', '600 từ vựng TOEIC', '/toeic-600/'],
          ['french', '🇫🇷', 'Tiếng Pháp A1–A2', '/french/'],
          ['french-taxi', '🚕', 'Le Nouveau Taxi 1 · 24 bài', '/french-taxi/'],
          ['phonology', '🗣️', 'Âm vị học', '/phonology/'],
          ['dlnn', '📖', 'Dẫn luận ngôn ngữ (DLNN)', '/dlnn/'],
        ]
      : [
          ['eviu', '📚', 'EVIU', '/eviu/'],
          ['reading', '📖', 'Reading Practice', '/reading-practice/'],
          ['foundation', '📖', 'English Foundation', '/foundation/'],
          ['skills', '✦', 'English Skills', '/english-skills/'],
          ['work', '✎', 'Tiếng Anh công việc · 30 ngày', '/markdown/?course=list'],
          ['markdown', '≡', 'Markdown & Quiz', '/markdown/'],
        ];
  const { tools: visibleTools, courses: visibleBaseLinks } = resolveVisibleTabs(
    tabConfig,
    TOOLS,
    baseLinks,
  );

  useEffect(() => {
    if (
      user &&
      onToolSelect &&
      tabConfig &&
      visibleTools.length > 0 &&
      TOOLS.some((item) => item.id === currentTab) &&
      !visibleTools.some((item) => item.id === currentTab)
    ) {
      onToolSelect(visibleTools[0].id);
    }
  }, [user, currentTab, onToolSelect, tabConfig, visibleTools]);

  if (loading) return null;
  if (!user) return <LoginView onLoginSuccess={setUser} />;
  if (
    ['toeic', 'french', 'french-taxi', 'phonology', 'dlnn'].includes(currentTab) &&
    user.username !== 'yentr'
  ) {
    return (
      <main className="foundation-page">
        <p className="status-error" role="alert">
          Bạn không có quyền xem mục này.
        </p>
      </main>
    );
  }
  if (['visual-samples', 'base-prompt'].includes(currentTab)) {
    if (visualSamplesStatus === 'loading') return null;
    if (visualSamplesStatus === 'denied') {
      return (
        <main className="foundation-page">
          <p className="status-error" role="alert">
            Bạn không có quyền xem mục này.
          </p>
        </main>
      );
    }
  }

  const handleLogout = onLogout || logout;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

  const openMenuConfig = () => {
    const nextTools = {};
    if (user?.username === 'thanhpv') {
      const toolMap = new Map(
        (Array.isArray(tabConfig?.tools) ? tabConfig.tools : []).map((t) => [
          t.id,
          Boolean(t.enabled),
        ]),
      );
      for (const item of TOOLS) {
        nextTools[item.id] = toolMap.has(item.id) ? toolMap.get(item.id) : true;
      }
    }
    const nextCourses = {};
    const courseMap = new Map(
      (Array.isArray(tabConfig?.courses) ? tabConfig.courses : []).map((c) => [
        c.id,
        Boolean(c.enabled),
      ]),
    );
    for (const [id] of baseLinks) {
      nextCourses[id] = courseMap.has(id) ? courseMap.get(id) : true;
    }
    setDraftTools(nextTools);
    setDraftCourses(nextCourses);
    setMenuConfigError('');
    setMenu(false);
    setMenuConfigOpen(true);
  };

  const handleSaveMenuConfig = async () => {
    setSavingMenuConfig(true);
    setMenuConfigError('');
    try {
      const payload = {
        tools:
          user?.username === 'thanhpv'
            ? TOOLS.map((item) => ({ id: item.id, enabled: draftTools[item.id] !== false }))
            : [],
        courses: baseLinks.map(([id]) => ({ id, enabled: draftCourses[id] !== false })),
      };
      const saved = await saveTabConfig(payload);
      setTabConfig(saved);
      setMenuConfigOpen(false);
    } catch (error) {
      setMenuConfigError(error?.message || 'Không lưu được cấu hình menu.');
    } finally {
      setSavingMenuConfig(false);
    }
  };

  const links = visualTabs.length ? [...visibleBaseLinks, ...visualTabs] : visibleBaseLinks;
  const nav = (
    <>
      {user.username === 'thanhpv' &&
        [...new Set(visibleTools.map((item) => item.group))].map((group) => (
          <div className="nav-group" key={group}>
            <span className="eyebrow">{group}</span>
            {visibleTools
              .filter((item) => item.group === group)
              .map((item) =>
                onToolSelect ? (
                  <button
                    type="button"
                    key={item.id}
                    className={`nav-item ${currentTab === item.id ? 'is-current' : ''}`}
                    aria-current={currentTab === item.id ? 'page' : undefined}
                    onClick={() => {
                      onToolSelect(item.id);
                      setMenu(false);
                    }}
                  >
                    <span aria-hidden="true">{item.icon}</span>
                    {item.name}
                    {currentTab === item.id && (
                      <span className="nav-arrow" aria-hidden="true">
                        ↗
                      </span>
                    )}
                  </button>
                ) : (
                  <a key={item.id} className="nav-item" href={`${basePath}/?tool=${item.id}`}>
                    <span aria-hidden="true">{item.icon}</span>
                    {item.name}
                  </a>
                ),
              )}
          </div>
        ))}
      {links.length > 0 && (
        <div className="nav-group">
          <span className="eyebrow">Khóa học</span>
          {links.map(([id, icon, label, href]) => (
            <a
              key={id}
              className={`nav-item ${currentTab === id ? 'is-current' : ''}`}
              aria-current={currentTab === id ? 'page' : undefined}
              href={`${basePath}${href}`}
              target={['work', 'markdown'].includes(id) ? '_blank' : undefined}
              rel={['work', 'markdown'].includes(id) ? 'noopener noreferrer' : undefined}
            >
              <span aria-hidden="true">{icon}</span>
              {label}
              {currentTab === id && (
                <span className="nav-arrow" aria-hidden="true">
                  ↗
                </span>
              )}
            </a>
          ))}
        </div>
      )}
      <div className="nav-group">
        <span className="eyebrow">Cài đặt</span>
        <button type="button" className="nav-item" onClick={openMenuConfig}>
          <span aria-hidden="true">⚙</span>
          Quản lý menu
        </button>
      </div>
    </>
  );

  return (
    <div
      className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''} ${focus ? 'focus-mode' : ''}`}
    >
      <a className="skip-link" href="#study-content">
        Đến nội dung học
      </a>
      <aside className="sidebar">
        <div className="sidebar-header">
          <a className="brand" href={`${basePath}/`}>
            <KotobaBrandMark />
            <span>
              KOTOBA<span className="brand-lab"> LAB</span>
              <small>HỌC MỘT CHÚT. NHỚ THẬT LÂU.</small>
            </span>
          </a>
          <Button
            variant="secondary"
            size="sm"
            shape="pill"
            className="sidebar-collapse-btn"
            onClick={toggleSidebar}
            aria-label="Thu gọn thanh bên"
            title="Thu gọn thanh bên"
          >
            ◀ Ẩn
          </Button>
        </div>
        <nav aria-label="Công cụ học">{nav}</nav>
        <div className="sidebar-user">
          <div className="user-profile">
            <span className="user-chip" aria-label={`Tài khoản ${user.username}`}>
              <span aria-hidden="true">👤</span> {user.name}
            </span>
          </div>
          <Button
            variant="secondary"
            size="sm"
            shape="pill"
            className="button-logout"
            onClick={handleLogout}
            aria-label="Đăng xuất"
          >
            Đăng xuất
          </Button>
        </div>
        <p className="sidebar-note">
          日本語 · English · Français
          <br />
          Không gian nhỏ cho những tiến bộ lớn.
        </p>
      </aside>
      <div className="app-workspace">
        <header className="app-header">
          <div className="header-left">
            <div className="mobile-brand">
              <span aria-hidden="true">言</span> KOTOBA LAB
            </div>
            <Button
              shape="pill"
              className="desktop-sidebar-toggle"
              onClick={toggleSidebar}
              aria-label={collapsed ? 'Hiện thanh bên' : 'Ẩn thanh bên'}
              title={collapsed ? 'Hiện thanh bên' : 'Ẩn thanh bên'}
              aria-expanded={!collapsed}
            >
              {collapsed ? '▶ Hiện menu' : '◀ Ẩn menu'}
            </Button>
            <span className="header-context">
              {contextGroup || 'Khóa học'} <span aria-hidden="true">/</span>{' '}
              {contextLabel || links.find(([id]) => id === currentTab)?.[2] || 'Công cụ học'}
            </span>
          </div>
          <div className="header-actions">
            {!focus && (
              <Button
                shape="pill"
                className="mobile-menu"
                onClick={() => setMenu(true)}
                aria-label="Đổi công cụ học"
              >
                ☰ Công cụ
              </Button>
            )}
            <span className="user-chip" title={`Tài khoản: ${user.name}`}>
              <span aria-hidden="true">👤</span> {user.name}
            </span>
            <Button shape="pill" className="button-logout" onClick={handleLogout}>
              Đăng xuất
            </Button>
            <Button
              shape="icon"
              onClick={() => setThemeOpen(true)}
              aria-label="Chọn giao diện"
              title="Chọn giao diện"
            >
              🎨
            </Button>
            {headerActions}
          </div>
        </header>
        <main id="study-content" tabIndex={-1}>
          {children}
        </main>
        <footer className="app-footer">
          Từng từ một. Từng ngày một. <span>言語 & IELTS</span>
        </footer>
      </div>
      <Dialog open={menu} onClose={() => setMenu(false)} title="Khóa học">
        {nav}
        <div
          className="mobile-user-actions"
          style={{
            marginTop: 'var(--space-4)',
            paddingTop: 'var(--space-3)',
            borderTop: 'var(--border)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span className="user-chip">
            <span aria-hidden="true">👤</span> {user.name}
          </span>
          <Button
            size="sm"
            shape="pill"
            className="button-logout"
            onClick={() => {
              setMenu(false);
              handleLogout();
            }}
            aria-label="Đăng xuất"
          >
            Đăng xuất
          </Button>
        </div>
      </Dialog>
      <Dialog
        open={themeOpen}
        onClose={() => setThemeOpen(false)}
        title="Chọn giao diện"
        footer={
          <Button variant="primary" onClick={() => setThemeOpen(false)}>
            Xong ✓
          </Button>
        }
      >
        <p className="helper">Chọn bảng màu pastel sáng sủa cho toàn bộ ứng dụng.</p>
        <div className="cozy-theme-grid" role="group" aria-label="Bảng màu giao diện">
          {COZY_THEMES.map((item) => {
            const active = cozyTheme === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`cozy-theme-card ${active ? 'is-active' : ''}`}
                aria-pressed={active}
                onClick={() => setCozyTheme(applyCozyTheme(item.id))}
              >
                <span className="cozy-theme-meta">
                  <strong>
                    {item.name}
                    {active ? ' ✓' : ''}
                  </strong>
                  <small>{item.description}</small>
                </span>
                <span className="cozy-theme-swatches" aria-hidden="true">
                  {item.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="cozy-theme-swatch"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </Dialog>
      <Dialog
        open={menuConfigOpen}
        onClose={() => setMenuConfigOpen(false)}
        title="Quản lý menu"
        footer={
          <>
            <Button
              disabled={savingMenuConfig}
              onClick={() => {
                const allTools = {};
                if (user?.username === 'thanhpv') {
                  for (const item of TOOLS) allTools[item.id] = true;
                }
                const allCourses = {};
                for (const [id] of baseLinks) allCourses[id] = true;
                setDraftTools(allTools);
                setDraftCourses(allCourses);
              }}
            >
              Bật tất cả
            </Button>
            <Button disabled={savingMenuConfig} onClick={() => setMenuConfigOpen(false)}>
              Hủy
            </Button>
            <Button variant="primary" disabled={savingMenuConfig} onClick={handleSaveMenuConfig}>
              {savingMenuConfig ? 'Đang lưu…' : 'Lưu cấu hình'}
            </Button>
          </>
        }
      >
        <p className="helper">
          Bật hoặc tắt các mục hiển thị trên thanh bên và menu. Cấu hình được lưu trên Turso DB.
        </p>
        {user.username === 'thanhpv' && (
          <div className="menu-config-group">
            <span className="eyebrow">Công cụ học</span>
            <div className="menu-config-list">
              {TOOLS.map((item) => (
                <label className="menu-config-row" key={item.id}>
                  <input
                    type="checkbox"
                    checked={draftTools[item.id] !== false}
                    onChange={(e) =>
                      setDraftTools((prev) => ({ ...prev, [item.id]: e.target.checked }))
                    }
                  />
                  <span>
                    <span aria-hidden="true">{item.icon} </span>
                    {item.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        )}
        <div className="menu-config-group">
          <span className="eyebrow">Khóa học</span>
          <div className="menu-config-list">
            {baseLinks.map(([id, icon, label]) => (
              <label className="menu-config-row" key={id}>
                <input
                  type="checkbox"
                  checked={draftCourses[id] !== false}
                  onChange={(e) => setDraftCourses((prev) => ({ ...prev, [id]: e.target.checked }))}
                />
                <span>
                  <span aria-hidden="true">{icon} </span>
                  {label}
                </span>
              </label>
            ))}
          </div>
        </div>
        <Status error>{menuConfigError}</Status>
      </Dialog>
    </div>
  );
}
