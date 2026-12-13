import { useState } from 'react';
import { profile, sideNav } from '../data/portfolio';

function CatalogLayout({ children, currentPage }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleLabel = sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar';
  const homePath = import.meta.env.BASE_URL;

  return (
    <>
      <div className="reference-bg" aria-hidden="true" />
      <div className="ink-wash" aria-hidden="true" />
      <div className={`catalog-layout${sidebarCollapsed ? ' catalog-layout--collapsed' : ''}`}>
        <aside className="volume-sidebar" aria-label="Site navigation">
          <div className="volume-sidebar__header">
            <a className="volume-sidebar__brand" href={homePath} aria-label={profile.name}>
              <span className="volume-sidebar__sigil" aria-hidden="true">AD</span>
              <span className="volume-sidebar__name">{profile.name}</span>
            </a>
            <button
              className="volume-sidebar__toggle"
              type="button"
              aria-controls="sidebar-navigation"
              aria-expanded={!sidebarCollapsed}
              aria-label={toggleLabel}
              title={toggleLabel}
              onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}
            />
          </div>
          <p className="volume-sidebar__title">{profile.title}</p>

          <nav id="sidebar-navigation" className="volume-sidebar__nav">
            {sideNav.map((item) => {
              const href = currentPage && item.href.startsWith('#') ? `${homePath}${item.href}` : item.href;

              return (
                <a
                  key={item.href}
                  href={href}
                  aria-label={item.label}
                  aria-current={item.href === currentPage ? 'page' : undefined}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <span className="volume-sidebar__index" aria-hidden="true">{item.shortLabel}</span>
                  <span className="volume-sidebar__label">{item.label}</span>
                </a>
              );
            })}
          </nav>
        </aside>
        <main className="catalog-page">{children}</main>
      </div>
    </>
  );
}

export default CatalogLayout;
