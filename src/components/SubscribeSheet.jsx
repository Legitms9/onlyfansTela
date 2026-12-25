import { useState } from 'react';
import { profile, site } from '../config.js';
import { getStripe } from '../lib/stripe.js';
import { formatMoney } from '../lib/format.js';

// Painel deslizante (bottom sheet) de assinatura.
// Fica DENTRO da tela de perfil — não é uma rota separada.
export default function SubscribeSheet({ onClose }) {
  const [planId, setPlanId] = useState(profile.plans[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const plan = profile.plans.find((p) => p.id === planId);

  async function pay() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/create-checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${site.name} — ${plan.label}`,
          amount: plan.amount,
          currency: site.currency,
          successUrl: window.location.origin + site.successPath,
          cancelUrl: window.location.origin + site.cancelPath,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Falha ao criar checkout');

      const stripe = await getStripe();
      if (!stripe) {
        throw new Error('Configure a chave pública do Stripe em src/config.js.');
      }
      const { error: stripeError } = await stripe.redirectToCheckout({ sessionId: data.id });
      if (stripeError) throw stripeError;
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  return (
    <div className="sheet-overlay" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="sheet-head">
          <h3>Assinar @{profile.username}</h3>
          <button className="sheet-close" onClick={onClose} aria-label="Fechar">
            ✕
          </button>
        </div>
        <p className="sheet-sub">Escolha o plano e conclua o pagamento seguro.</p>

        <div className="plans">
          {profile.plans.map((p) => (
            <label key={p.id} className={`plan ${planId === p.id ? 'selected' : ''}`}>
              <input
                type="radio"
                name="plan"
                value={p.id}
                checked={planId === p.id}
                onChange={() => setPlanId(p.id)}
              />
              <div>
                <strong>{p.label}</strong>
                <span className="plan-desc">{p.description}</span>
              </div>
              <span className="plan-price">{formatMoney(p.amount)}</span>
            </label>
          ))}
        </div>

        <button className="btn-primary full" onClick={pay} disabled={loading}>
          {loading ? 'Redirecionando…' : `Pagar ${formatMoney(plan.amount)}`}
        </button>

        {error && <p className="error">{error}</p>}
      </div>
    </div>
  );
}
