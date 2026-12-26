# Publicar na Netlify (Exclusivo · Geovanna Mendez)

## Opção 1 — Netlify Drop (mais fácil, dá trabalho zero no celular)
1. Entre em **https://app.netlify.com** (logado — isso é obrigatório, senão o
   Netlify não roda o build e o botão de pagamento fica morto).
2. Vá em **Add new site → Deploy a manual project** (ou https://app.netlify.com/drop).
3. Arraste/solte **esta pasta do projeto** (a que contém `package.json` e
   `netlify.toml`). Pode mandar o `.zip` pelo navegador do celular que ele
   descompacta sozinho.
4. O Netlify lê o `netlify.toml` e roda: `npm run build` → publica `dist`.
5. **Configurações → Environment variables → Add** → nome `STRIPE_SECRET_KEY`,
   valor `sk_test_...` (sua chave SECRETA de teste do Stripe).
6. **Deploys → Trigger deploy → Retry deploy** (pra função pegue a env nova).
7. Abra a URL `https://...netlify.app` → Login → Assinar → testar com cartão
   `4242 4242 4242 4242`, validade futura, CVC qualquer.

## Opção 2 — Git (recomendado: atualiza sozinho a cada push)
```
app.netlify.com/start → GitHub → Legitms9/onlyfansTela → Deploy
```
Depois é só `git push` que o site re-deploya sozinho. Configure a
`STRIPE_SECRET_KEY` igual à opção 1.

## Opção 3 — Terminal (Netlify CLI)
```bash
npm install -g netlify-cli      # exige Node >= 22.13
cd onlyfans-prototype
netlify login
netlify deploy --build --prod
```

## Antes de publicar, troque a chave pública
Em `src/config.js`:
```js
stripePublishableKey: 'pk_test_COLOQUE_SUA_AQUI',   // chave PUBLICA do Stripe
```
Sem isso a página abre mas o pagamento não acontece (aparece o aviso na tela).

## O que cada arquivo faz
| Arquivo | Função |
|---|---|
| `netlify.toml` | build `npm run build`, publica `dist`, aponta as funções e os redirects |
| `netlify/functions/create-checkout.js` | cria a Stripe Checkout Session no servidor |
| `netlify/functions/package.json` | diz pro Netlify instalar `stripe` junto da função |
| `public/_redirects` | plano B de fallback SPA (vai parar dentro de `dist/`) |
| `src/config.js` | **tudo que é editável**: marca, nome, bio, preços, fotos |
| `public/images/` | avatar, capa e fotos dos posts (troque mantendo o nome) |

## Aviso importante
⚠️ **Nunca** coloque a `sk_test_...` (chave secreta) dentro do código ou no
`netlify.toml` — ela vai em **Environment variables** do painel. E não publique
o site inteiro num repositório que você queira privado depois sem antes girar
as chaves, ok?
