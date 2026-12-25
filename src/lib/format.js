import { site } from '../config.js';

// Formata centavos (ex.: 2990) para moeda (ex.: R$ 29,90)
export function formatMoney(amountCents) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: site.currency.toUpperCase(),
  }).format((amountCents || 0) / 100);
}
