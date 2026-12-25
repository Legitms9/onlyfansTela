import { useAuth } from '../context/Auth.jsx';
import { IconLock, IconPlay } from './icons.jsx';

// Grade de miniaturas (aba "Galeria")
export default function PostGrid({ posts, onOpen }) {
  const { subscribed } = useAuth();

  return (
    <div className="grid">
      {posts.map((p) => {
        const locked = p.locked && !subscribed;
        return (
          <button
            type="button"
            className="card"
            key={p.id}
            onClick={() => (onOpen ? onOpen(p) : undefined)}
            aria-label={p.title}
          >
            <div
              className="thumb"
              style={{
                backgroundImage: `url(${p.image})`,
                backgroundPosition: p.imgPos || 'center',
              }}
            >
              {p.type === 'video' && !locked && (
                <span className="badge">
                  <IconPlay size={12} />
                </span>
              )}
              {locked && (
                <span className="lock">
                  <IconLock size={26} />
                </span>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
