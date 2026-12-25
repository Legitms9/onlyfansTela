import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { profile, ui } from '../config.js';
import FeedList from '../components/FeedList.jsx';
import PostGrid from '../components/PostGrid.jsx';
import SubscribeSheet from '../components/SubscribeSheet.jsx';
import { formatMoney } from '../lib/format.js';
import {
  IconBadge, IconLock, IconChevronLeft, IconDots, IconCamera, IconGrid,
} from '../components/icons.jsx';

export default function Profile() {
  const { subscribed } = useAuth();
  const navigate = useNavigate();
  const single = ui.singleScreen;

  const [tab, setTab] = useState('posts'); // posts | gallery
  const [sheetOpen, setSheetOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    document.body.style.overflow = sheetOpen || lightbox ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sheetOpen, lightbox]);

  function onSubscribe() {
    if (single) setSheetOpen(true);
    else navigate('/checkout');
  }

  function onOpenPost(post) {
    const locked = post.locked && !subscribed;
    if (locked) {
      if (single) setSheetOpen(true);
      else navigate('/checkout');
      return;
    }
    if (single) setLightbox(post);
    else navigate(`/post/${post.id}`);
  }

  return (
    <main className="profile">
      {single && (
        <div className="mobile-top">
          <button className="icon-btn" onClick={() => window.history.back()} aria-label="Voltar">
            <IconChevronLeft />
          </button>
          <div className="mobile-top-title">
            <strong>{profile.displayName}</strong>
            <span>{typeof window !== 'undefined' ? window.location.host : ''}/{profile.username}</span>
          </div>
          <button className="icon-btn" aria-label="Menu">
            <IconDots />
          </button>
        </div>
      )}

      {/* ===== Cabeçalho do perfil (estilo referência) ===== */}
      <div className="cover-wrap">
        <div className="cover" style={{ backgroundImage: `url(${profile.cover})` }} />
        <button className="camera-chip" aria-label="Editar capa">
          <IconCamera size={16} />
        </button>
      </div>

      <div className="profile-head">
        <div className="head-row">
          <img className="avatar" src={profile.avatar} alt={profile.displayName} />
        </div>

        <div className="name-row">
          <h1 className="display-name">
            {profile.displayName}
            {profile.verified && <IconBadge size={17} />}
            <IconLock size={16} className="mini-lock" />
          </h1>
          <button className="icon-btn ghost-circle" aria-label="Mais opções">
            <IconDots size={18} />
          </button>
        </div>
        <p className="username">@{profile.username}</p>

        <p className="joined">
          Entrou em {profile.joined}
          {profile.location && <> · {profile.location}</>}
          {profile.online && (
            <>
              {' '}· <span className="online"><i className="dot" />Online agora</span>
            </>
          )}
        </p>

        {/* linha de destaque rosa */}
        <p className="promo-line">
          <span className="promo-text">{profile.promo.text}</span>
          <a href={profile.promo.link}>{profile.promo.linkLabel}</a>
        </p>

        <p className="bio">{profile.bio}</p>

        <div className="stats">
          <span><strong>{profile.stats.posts}</strong> postagens</span>
          <span><strong>{profile.stats.photos}</strong> mídias</span>
          <span><strong>{profile.stats.videos}</strong> vídeos</span>
        </div>

        {/* etiquetas de conteúdo (opcional: deixe tags: [] pra esconder) */}
        {profile.tags?.length > 0 && (
          <div className="tag-row">
            {profile.tags.map((t) => (
              <span className="tag" key={t}>{t}</span>
            ))}
          </div>
        )}

        {/* ===== Card de assinatura (estilo painel direito da referência) ===== */}
        <section className="subscription-card">
          <header>
            <h2>{profile.subscription.title.toUpperCase()}</h2>
            {profile.official && <span className="official-pill">OFFICIAL</span>}
          </header>
          {profile.subscription.rows.map((row) => (
            <div className="sub-row" key={row.label}>
              <div>
                <span className="sub-label">{row.label}</span>
                <span className="sub-note">{row.note}</span>
              </div>
              <div className="sub-right">
                <strong>{row.price}</strong>
                <button className="btn-blue sm" onClick={onSubscribe}>
                  {subscribed ? 'Incluir' : row.cta}
                </button>
              </div>
            </div>
          ))}
          <a className="terms" href="#">{profile.subscription.termsLabel}</a>
        </section>

        {/* ===== Abas ===== */}
        <div className="tabs">
          <button className={tab === 'posts' ? 'active' : ''} onClick={() => setTab('posts')}>
            MINHAS POSTAGENS
          </button>
          <button className={tab === 'gallery' ? 'active' : ''} onClick={() => setTab('gallery')}>
            <IconGrid size={15} /> GALERIA
          </button>
        </div>
      </div>

      {/* ===== Feed ===== */}
      <section className="feed container">
        {tab === 'posts' ? (
          <FeedList posts={profile.posts} onOpen={onOpenPost} />
        ) : (
          <PostGrid posts={profile.posts} onOpen={onOpenPost} />
        )}
      </section>

      {single && (
        <>
          {sheetOpen && <SubscribeSheet onClose={() => setSheetOpen(false)} />}
          {lightbox && (
            <div className="lightbox" onClick={() => setLightbox(null)}>
              <button className="lightbox-close" onClick={() => setLightbox(null)} aria-label="Fechar">✕</button>
              <div className="lightbox-media" style={{ backgroundImage: `url(${lightbox.image})` }} />
              <p className="lightbox-caption">{lightbox.title}</p>
            </div>
          )}
        </>
      )}
    </main>
  );
}
