import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Compass, House, Info, Menu, Settings, Trophy, X } from 'lucide-react';
import Pip from './Pip';
import { useApp } from '../context/AppContext';

const LINKS = [
  { to: '/', label: 'Home', icon: House, end: true },
  { to: '/explore', label: 'Explore', icon: Compass },
  { to: '/achievements', label: 'Achievements', icon: Trophy },
  { to: '/about', label: 'About', icon: Info },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { unlocked } = useApp();
  const count = Object.keys(unlocked).length;

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="navbar">
      <div className="navbar-inner container">
        <NavLink to="/" className="brand" aria-label="Oopsie home">
          <Pip size={38} expression="happy" title="Oopsie logo" />
          <span className="brand-word">Oopsie</span>
        </NavLink>
        <button
          className="icon-btn nav-toggle"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="main-nav" className={`nav-links ${open ? 'is-open' : ''}`} aria-label="Main">
          {LINKS.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={17} aria-hidden="true" />
              <span>{label}</span>
              {label === 'Achievements' && count > 0 && <span className="nav-badge">{count}</span>}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
