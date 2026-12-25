import { Link } from 'react-router-dom';
import { site } from '../config.js';
import { IconSparkle } from './icons.jsx';

// Marca — o nome vem de src/config.js (site.name)
export default function Brand({ size = 20, withLink = true }) {
  const inner = (
    <span className="brand">
      <IconSparkle size={size + 4} className="brand-mark" />
      <span className="brand-text">{site.name}</span>
    </span>
  );
  return withLink ? <Link to="/">{inner}</Link> : inner;
}
