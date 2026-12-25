import { loadStripe } from '@stripe/stripe-js';
import { site } from '../config.js';

let stripePromise;

// Carrega o Stripe uma única vez com a chave pública de config.js
export function getStripe() {
  if (!stripePromise) {
    stripePromise = loadStripe(site.stripePublishableKey);
  }
  return stripePromise;
}
