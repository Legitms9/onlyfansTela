/**
 * Função serverless da Netlify que cria uma Stripe Checkout Session.
 *
 * O front-end (src/pages/Checkout.jsx) faz POST em /api/create-checkout
 * enviando { name, amount, currency, successUrl, cancelUrl }.
 * Aqui usamos price_data "na hora" (dinâmico), então NÃO é preciso criar
 * Price IDs no Stripe: basta definir o valor em src/config.js.
 *
 * Requer a env var STRIPE_SECRET_KEY (modo teste: sk_test_...) configurada
 * nas variáveis de ambiente da Netlify.
 */
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  if (!process.env.STRIPE_SECRET_KEY) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        error:
          'STRIPE_SECRET_KEY não configurada. Defina a env var nas configurações da Netlify (Site settings > Environment variables).',
      }),
    };
  }

  try {
    const {
      name = 'Assinatura',
      amount = 0,
      currency = 'brl',
      successUrl,
      cancelUrl,
      quantity = 1,
    } = JSON.parse(event.body || '{}');

    if (!amount || amount <= 0) {
      return {
        statusCode: 400,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Valor (amount) inválido.' }),
      };
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency,
            product_data: { name },
            unit_amount: amount, // em centavos
          },
          quantity,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: session.id }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message }),
    };
  }
};
