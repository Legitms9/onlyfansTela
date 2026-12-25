import { useAuth } from '../context/Auth.jsx';
import { profile } from '../config.js';
import {
  IconLock, IconPlay, IconHeart, IconComment, IconKebab, IconBadge,
} from './icons.jsx';

function NameRow() {
  return (
    <span className="verified-name">
      {profile.displayName}
      {profile.verified && <IconBadge size={15} />}
      <IconLock size={14} className="mini-lock" />
    </span>
  );
}

// Banner entre posts (como na referência)
function PromoBanner({ banner }) {
  return (
    <div className="promo-banner">
      <div className="promo-info">
        <img className="promo-avatar" src={banner.avatar} alt="" />
        <div>
          <span className="verified-name">
            {banner.name}
            <IconBadge size={13} />
          </span>
          <span className="promo-user">@{banner.username}</span>
        </div>
      </div>
      <div className="promo-thumbs">
        {banner.thumbs.map((t) => (
          <img key={t} src={t} alt="" />
        ))}
      </div>
    </div>
  );
}

// Feed em cartões (abas "Postagens")
export default function FeedList({ posts, onOpen }) {
  const { subscribed } = useAuth();
  const every = profile.bannerEvery || 0;
  const banners = profile.promoBanners || [];

  return (
    <div className="feed-list">
      {posts.map((post, i) => {
        const locked = post.locked && !subscribed;
        return (
          <div key={post.id} className="feed-item">
            <article className="post-card">
              <header className="post-head">
                <img className="post-avatar" src={profile.avatar} alt="" />
                <div className="post-who">
                  <NameRow />
                  <span className="post-user">@{profile.username}</span>
                </div>
                <div className="post-when">
                  <span>{post.time}</span>
                  <button className="icon-btn tiny" aria-label="Mais opções">
                    <IconKebab />
                  </button>
                </div>
              </header>

              {post.text && <p className="post-text">{post.text}</p>}
              {post.link && (
                <a className="post-link" href={post.link} target="_blank" rel="noreferrer">
                  {post.link}
                </a>
              )}

              <button
                type="button"
                className={`post-media ${locked ? 'is-locked' : ''}`}
                style={
                  locked
                    ? undefined // como na referência: caixa cinza lisa, sem vazar a foto
                    : { backgroundImage: `url(${post.image})`, backgroundPosition: post.imgPos || 'center' }
                }
                onClick={() => onOpen?.(post)}
                aria-label={post.title}
              >
                {locked ? (
                  <IconLock size={44} className="media-lock" />
                ) : (
                  post.type === 'video' && <span className="media-play"><IconPlay size={26} /></span>
                )}
              </button>

              <div className="post-meta">
                <span className="post-count">
                  <IconHeart size={17} /> {post.likes || 0}
                </span>
                <span className="post-count">
                  <IconComment size={17} /> {post.comments || 0}
                </span>
                <button className="icon-btn tiny" aria-label="Mais opções">
                  <IconKebab />
                </button>
              </div>

              {locked && (
                <button className="btn-subscribe-block" onClick={() => onOpen?.(post)}>
                  ASSINE PARA VER MAIS POSTS
                </button>
              )}
            </article>

            {every > 0 && banners.length > 0 && (i + 1) % every === 0 && i < posts.length - 1 && (
              <PromoBanner banner={banners[Math.floor(i / every) % banners.length]} />
            )}
          </div>
        );
      })}
    </div>
  );
}
