import { useNavigate } from 'react-router-dom';
import { IconChevronLeft } from './icons.jsx';

// Cabeçalho de tela (voltar + título) no estilo app mobile.
export default function PageHeader({ title, subtitle, right }) {
  const navigate = useNavigate();
  return (
    <div className="page-header">
      <button className="icon-btn" onClick={() => navigate(-1)} aria-label="Voltar">
        <IconChevronLeft />
      </button>
      <div className="page-header-title">
        <strong>{title}</strong>
        {subtitle && <span>{subtitle}</span>}
      </div>
      <div className="page-header-right">{right}</div>
    </div>
  );
}
