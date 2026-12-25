import { site } from '../config.js';

/**
 * Chama a função serverless da Netlify (netlify/functions/create-checkout.js)
 * e devolve o id da Stripe Checkout Session.
 *
 * Centraliza aqui o parsing porque, rodando SEM a Netlify (npm run dev /
 * npm run preview / server.cjs), a rota /api/create-checkout não existe:
 * o servidor devolve HTML ou nada, e um `res.json()` cru estourava com
 * "Unexpected end of JSON input". Agora a mensagem diz onde está o problema.
 */
export async function createCheckoutSession(plan) {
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

  const raw = await res.text();

  let data;
  try {
    data = raw ? JSON.parse(raw) : {};
  } catch {
    throw new Error(
      'A rota /api/create-checkout não respondeu JSON. Ela só existe quando o site está ' +
      'publicado na Netlify (ou rodando com "netlify dev"). Testando localmente com ' +
      'npm run dev / preview o pagamento não acontece — isso é esperado.'
    );
  }

  if (!res.ok) throw new Error(data.error || 'Falha ao criar a sessão de checkout.');
  if (!data.id) throw new Error(data.error || 'A função não devolveu o id da sessão do Stripe.');

  return data.id;
}
