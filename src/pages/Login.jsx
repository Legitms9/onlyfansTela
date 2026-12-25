import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Brand from '../components/Brand.jsx';
import { IconChevronLeft } from '../components/icons.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!email) return;
    login(email); // protótipo: aceita qualquer dado
    navigate(from, { replace: true });
  }

  return (
    <div className="screen">
      <PageHeader title="Entrar" />
      <div className="container auth">
        <div className="auth-card">
          <div className="auth-brand">
            <Brand withLink={false} size={26} />
          </div>
          <p className="muted center">
            Protótipo — aceita qualquer e-mail/senha. Nenhum dado é enviado a lugar nenhum.
          </p>
          <form onSubmit={submit}>
            <label>
              E-mail
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                required
              />
            </label>
            <label>
              Senha
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
              />
            </label>
            <button className="btn-primary full" type="submit">
              Entrar
            </button>
          </form>
          <button className="link-btn" onClick={() => navigate('/')}>
            <IconChevronLeft size={14} /> Voltar ao perfil
          </button>
        </div>
      </div>
    </div>
  );
}
