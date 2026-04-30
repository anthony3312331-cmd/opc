import { LogIn, Menu, X } from 'lucide-react';
import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'space', label: 'Space' },
  { id: 'cases', label: 'Cases' },
];

export const Navbar = ({ currentRoute, setCurrentRoute }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const goTo = route => {
    setCurrentRoute(route);
    setMenuOpen(false);
  };

  return (
    <header className="opc-header">
      <button className="opc-brand" onClick={() => goTo('home')} aria-label="返回 OPC 首页">
        <span>OPC</span>
        <strong>Open Partnership Cloud</strong>
      </button>

      <nav className="opc-nav" aria-label="Primary navigation">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            onClick={() => goTo(item.id)}
            className={currentRoute === item.id ? 'is-active' : ''}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="opc-header-actions">
        <button className="opc-ghost-action" onClick={() => goTo('auth')}>
          <LogIn aria-hidden="true" /> Sign in
        </button>
        <button className="opc-solid-action" onClick={() => goTo('contact')}>
          Join OPC
        </button>
      </div>

      <button
        className="opc-menu-trigger"
        onClick={() => setMenuOpen(value => !value)}
        aria-expanded={menuOpen}
        aria-label="切换导航菜单"
      >
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>

      {menuOpen && (
        <div className="opc-mobile-menu">
          {[...NAV_ITEMS, { id: 'auth', label: 'Sign in' }, { id: 'contact', label: 'Join OPC' }].map(item => (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              className={currentRoute === item.id ? 'is-active' : ''}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
