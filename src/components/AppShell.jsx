import { useEffect, useState } from 'react';

const navItems = [
  { id: 'home', label: 'Tổng quan', icon: '⌂' },
  { id: 'tracks', label: 'Lộ trình học', icon: '▦' },
  { id: 'progress', label: 'Tiến độ', icon: '↗' },
];

export default function AppShell({ route, go, children, completed, total }) {
  const [collapsed, setCollapsed] = useState(() => {
    try { return localStorage.getItem('code-thuc-chien-sidebar-collapsed') === 'true'; } catch { return false; }
  });

  useEffect(() => {
    try { localStorage.setItem('code-thuc-chien-sidebar-collapsed', String(collapsed)); } catch { /* Storage can be disabled by the browser. */ }
  }, [collapsed]);

  return (
    <div className={collapsed ? 'app-shell is-collapsed' : 'app-shell'}>
      <aside className="sidebar">
        <div className="brand-row"><button className="brand" onClick={() => go('home')} aria-label="Về trang tổng quan" title="Về trang tổng quan">
          <span className="brand-mark">&lt;/&gt;</span><span className="brand-name">code<span className="brand-dot">.</span>thực chiến</span>
        </button><button className="sidebar-toggle" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'} aria-expanded={!collapsed} title={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}>{collapsed ? '›' : '‹'}</button></div>
        <div className="sidebar-label">KHÔNG GIAN HỌC TẬP</div>
        <nav className="side-nav" aria-label="Điều hướng chính">
          {navItems.map((item) => (
            <button key={item.id} className={route.page === item.id || (route.page === 'track' && item.id === 'tracks') || (route.page === 'lesson' && item.id === 'tracks') ? 'side-link active' : 'side-link'} onClick={() => go(item.id)} title={collapsed ? item.label : undefined}>
              <span className="side-icon" aria-hidden="true">{item.icon}</span><span className="nav-label">{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-course-label">LỘ TRÌNH CỦA BẠN</div>
        <button className="side-course" onClick={() => go('track:Computer Science Foundations')} title={collapsed ? 'Nền tảng máy tính · 12 bài học' : undefined}>
          <span className="course-mini-icon foundation">CS</span>
          <span className="side-course-copy"><strong>Nền tảng máy tính</strong><small>12 bài học</small></span>
          <span className="side-chevron">›</span>
        </button>
        <div className="sidebar-bottom">
          <div className="side-progress"><div className="side-progress-top"><span>Tiến độ chung</span><b>{total ? Math.round(completed / total * 100) : 0}%</b></div><div className="progress-track"><i style={{ width: `${total ? completed / total * 100 : 0}%` }} /></div><small>{completed} / {total} bài hoàn thành</small></div>
          <div className="profile-chip"><span className="profile-avatar">H</span><span className="profile-copy"><strong>Góc học tập cá nhân</strong><small>Dữ liệu lưu trên máy</small></span><span className="profile-menu">···</span></div>
        </div>
      </aside>

      <div className="main-column">
        <header className="topbar">
          <div className="breadcrumb"><span>Không gian học tập</span><b>/</b><strong>{route.page === 'home' ? 'Tổng quan' : route.page === 'progress' ? 'Tiến độ' : route.page === 'lesson' ? 'Bài học' : 'Lộ trình'}</strong></div>
          <div className="topbar-actions"><span className="offline-pill"><i /> Học tập cá nhân</span><button className="help-button" onClick={() => go('progress')} aria-label="Xem lưu trữ dữ liệu">?</button></div>
        </header>
        <main className="main-content" key={route.key}>
          <div className="page-enter">{children}</div>
        </main>
      </div>

      <nav className="mobile-nav" aria-label="Điều hướng di động">
        {navItems.map((item) => <button key={item.id} className={route.page === item.id ? 'mobile-nav-item active' : 'mobile-nav-item'} onClick={() => go(item.id)}><span>{item.icon}</span>{item.label}</button>)}
      </nav>
    </div>
  );
}

export function PageHeading({ eyebrow, title, description, action }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1>{description && <p>{description}</p>}</div>{action}</div>;
}

export function ProgressBar({ value, className = '' }) {
  return <div className={`progress-track ${className}`}><i style={{ width: `${Math.max(0, Math.min(100, value))}%` }} /></div>;
}

export function EmptyState({ title, text, action, onClick }) {
  return <div className="empty-state"><div className="empty-illustration">✳</div><h3>{title}</h3><p>{text}</p>{action && <button className="button primary" onClick={onClick}>{action}</button>}</div>;
}
