import { NavLink } from 'react-router-dom';
import { profile } from '../config.js';
import { IconHome, IconCompass, IconBell, IconMail, IconGrid } from './icons.jsx';

// Barra inferior estilo app (substitui o trilho lateral do desktop).
export default function TabBar() {
  return (
    <nav className="tabbar">
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        <IconHome />
      </NavLink>
      <NavLink to="/" className="disabled">
        <IconCompass />
      </NavLink>
      <NavLink to="/" className="disabled">
        <IconBell />
      </NavLink>
      <NavLink to="/checkout" className={({ isActive }) => (isActive ? 'active' : '')}>
        <IconMail />
        <span className="dot-badge">3</span>
      </NavLink>
      <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
        <span className="tab-avatar">
          <img src={profile.avatar} alt="Você" />
        </span>
      </NavLink>
    </nav>
  );
}
