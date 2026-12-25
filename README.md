# Protótipo de Perfil (layout de assinatura)

Protótipo funcional de um perfil de plataforma de assinatura, feito em **React + Vite**,
com **Stripe Checkout em modo teste** e pronto pra hospedar na **Netlify**.
Todo o conteúdo é de teste (placeholders) — nenhum dado real é usado.

## Telas incluídas
- **Perfil** (`/`) — capa, avatar, bio, estatísticas, botão "Assinar" e grade de posts.
- **Login** (`/login`) — tela de acesso (aceita qualquer dado, só pra demo).
- **Checkout** (`/checkout`) — escolha de plano + pagamento via Stripe.
- **Post** (`/post/:id`) — detalhe do post com "paywall" que destrava após assinar.
- **Sucesso** (`/success`) — retorno do pagamento, desbloqueia o conteúdo.

## Como editar (sem programar)
Tudo que é "conteúdo" fica em **`src/config.js`**:
- Nome do site, moeda, chave pública do Stripe.
- Nome, @username, bio, foto de capa/avatar, planos e preços.
- Lista de posts (imagem, título, tipo, se é bloqueado).

Os placeholders de imagem ficam em `public/` (`placeholder-cover.svg`,
`placeholder-avatar.svg`, `public/posts/*.svg`). Troque pelas suas imagens.

## Rodar localmente
```bash
npm install
npm run dev          # abre em http://localhost:5173 (só a UI)
```
> O botão de pagamento precisa da função serverless. Para testar o fluxo
> completo do Stripe localmente, use o Netlify CLI:
> ```bash
> npm install -g netlify-cli
> netlify dev         # roda o site + a função /api/create-checkout
> ```

## Configurar o Stripe (modo teste)
1. Crie uma conta em https://stripe.com e vá em **Developers > API keys**.
2. Copie a **chave publicável** (`pk_test_...`) e cole em `src/config.js`
   no campo `stripePublishableKey`.
3. A **chave secreta** (`sk_test_...`) NÃO vai no código: ela é env var da Netlify.

## Deploy na Netlify
**Opção A — arraste a pasta `dist`:**
```bash
npm run build       # gera a pasta dist/
```
Depois arraste `dist/` no app da Netlify (https://app.netlify.com/drop).

**Opção B — conecte o repositório** no Netlify (recomendado): ele usa o
`netlify.toml` automaticamente (build `npm run build`, publish `dist`).

**Variáveis de ambiente (obrigatório pro pagamento):**
Em *Site settings > Environment variables*, adicione:
- `STRIPE_SECRET_KEY` = `sk_test_...` (sua chave secreta de teste)

Pronto — o botão "Pagar" cria uma sessão real de checkout do Stripe em modo teste.

### Cartão de teste (Stripe)
- Número: `4242 4242 4242 4242`
- Validade: qualquer data futura · CVC: qualquer 3 dígitos · CEP: qualquer

## Estrutura
```
src/
  config.js                 <- EDITE AQUI (conteúdo, preços, chaves)
  context/Auth.jsx          <- login/assinatura simulados
  lib/stripe.js             <- carrega Stripe
  lib/format.js             <- formata moeda
  components/               <- Navbar, PostGrid
  pages/                    <- Profile, Login, Checkout, Post, Success
netlify/functions/
  create-checkout.js        <- função serverless (Stripe Checkout Session)
public/                     <- imagens placeholder
netlify.toml                <- build + redirect da função + SPA fallback
```

## Aviso
Este é um protótipo de layout para fins de estudo/demonstração. Não utilize
logos, fotos ou dados pessoais de terceiros, e não o use para impersonificação
ou coleta de dados de terceiros.
