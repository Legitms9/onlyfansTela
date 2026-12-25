import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { profile } from '../config.js';
import PageHeader from '../components/PageHeader.jsx';
import { IconLock, IconPlay, IconCheck } from '../components/icons.jsx';

export default function Post() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, subscribed } = useAuth();
  const post = profile.posts.find((p) => String(p.id) === String(id));

  if (!post) {
    return (
      <div className="container">
        <p>Post não encontrado.</p>
        <Link to="/">Voltar ao perfil</Link>
      </div>
    );
  }

  const locked = post.locked && !subscribed;

  function unlock() {
    if (!user) navigate('/login', { state: { from: '/checkout' } });
    else navigate('/checkout');
  }

  return (
    <div className="screen">
      <PageHeader title={post.type === 'video' ? 'Vídeo' : 'Foto'} subtitle={`@${profile.username}`} />

      <div className="container post-page">
        <div className="post-media" style={{ backgroundImage: `url(${post.image})` }}>
          {locked ? (
            <span className="play">
              <IconLock size={30} />
            </span>
          ) : (
            post.type === 'video' && <span className="play"><IconPlay size={30} /></span>
          )}
        </div>

        <h1 className="post-title">{post.title}</h1>
        <p className="muted">
          {post.type === 'video' ? 'Vídeo' : 'Foto'} · @{profile.username}
        </p>

        {locked ? (
          <div className="paywall">
            <h3>
              <IconLock size={18} /> Conteúdo exclusivo
            </h3>
            <p>Assine para desbloquear este e todos os outros posts.</p>
            <button className="btn-primary full" onClick={unlock}>
              Ver planos e assinar
            </button>
          </div>
        ) : (
          <p className="unlocked">
            <IconCheck size={16} /> Conteúdo desbloqueado. Aqui entraria o vídeo/foto real
            (troque a imagem em <code>src/config.js</code>).
          </p>
        )}
      </div>
    </div>
  );
}
