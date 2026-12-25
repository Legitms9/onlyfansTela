import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { profile } from '../config.js';
import Brand from './Brand.jsx';
import { IconBell, IconMail, IconUser, IconLogout } from './icons.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <Brand size={22} />
      <nav className="nav-actions">
        <button className="icon-btn" title="Notificações">
          <IconBell size={21} />
        </button>
        <button className="icon-btn has-badge" title="Mensagens">
          <IconMail size={21} />
          <span className="dot-badge">3</span>
        </button>
        {user ? (
          <button
            className="icon-btn"
            title="Sair"
            onClick={() => {
              logout();
              navigate('/');
            }}
          >
            <IconLogout size={21} />
          </button>
        ) : (
          <Link to="/login" className="nav-avatar" title="Entrar">
            <img src={profile.avatar} alt="" />
          </Link>
        )}
      </nav>
    </header>
  );
}
