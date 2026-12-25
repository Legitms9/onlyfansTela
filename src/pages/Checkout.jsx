import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/Auth.jsx';
import { profile, site } from '../config.js';
import { getStripe } from '../lib/stripe.js';
import PageHeader from '../components/PageHeader.jsx';
import { formatMoney } from '../lib/format.js';

export default function Checkout() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [planId, setPlanId] = useState(profile.plans[0].id);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Protege a rota: só entra se logado.
  if (!user) {
    navigate('/login', { state: { from: '/checkout' } });
    return null;
  }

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
        throw new Error(
          'Chave pública do Stripe não configurada em src/config.js (stripePublishableKey).'
        );
      }

      const { error: stripeError } = await stripe.redirectToCheckout({
        sessionId: data.id,
      });
      if (stripeError) throw stripeError;
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  }

  return (
    <div className="screen">
      <PageHeader title="Assinar" subtitle={site.name} />

      <div className="container checkout">
        <p className="muted">Escolha o plano e conclua o pagamento seguro.</p>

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
          {loading ? 'Redirecionando…' : `Pagar ${formatMoney(plan.amount)} (teste)`}
        </button>

        {error && (
          <p className="error">
            {error}
            <br />
            <small>
              Dica: funciona ao deployar na Netlify (ou rodar <code>netlify dev</code>)
              com a env var STRIPE_SECRET_KEY definida.
            </small>
          </p>
        )}
      </div>
    </div>
  );
}
