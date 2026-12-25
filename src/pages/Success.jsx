import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { IconCheck } from '../components/icons.jsx';

export default function Success() {
  const { subscribe } = useAuth();

  useEffect(() => {
    subscribe(); // marca o usuário como assinante no protótipo
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="screen">
      <div className="container success">
        <div className="success-card">
          <div className="check">
            <IconCheck size={34} strokeWidth={2.6} />
          </div>
          <h1>Pagamento confirmado!</h1>
          <p className="muted">
            Obrigado pela assinatura. Agora todo o conteúdo exclusivo está desbloqueado.
          </p>
          <Link to="/" className="btn-primary">
            Ver perfil
          </Link>
        </div>
      </div>
    </div>
  );
}
