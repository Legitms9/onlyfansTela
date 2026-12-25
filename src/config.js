// ============================================================
//  CONFIGURAÇÃO EDITÁVEL DO PROTÓTIPO
//  Altere TUDO daqui sem mexer no código das telas.
// ============================================================

export const site = {
  // ⭐ NOME DA MARCA — troque aqui e reflete em TODAS as telas
  name: 'Exclusivo',

  // Chave PÚBLICA do Stripe em MODO TESTE (começa com pk_test_).
  stripePublishableKey: 'pk_test_51XXXX_SUA_CHAVE_PUBLICA_AQUI',

  // Moeda: 'brl' (Real), 'usd' (Dólar), etc.
  currency: 'brl',

  successPath: '/success',
  cancelPath: '/checkout',
};

export const ui = {
  // false = telas completas (Perfil + Login + Checkout + Post + Sucesso)
  // true  = somente a tela de PERFIL (assinatura vira painel deslizante)
  singleScreen: false,

  // Largura da "tela de celular" quando aberto no computador (px).
  mobileWidth: 430,
};

export const profile = {
  displayName: 'Luna Marés',
  username: 'lumamars',
  official: true,                 // selo "OFFICIAL" ao lado do nome
  joined: 'Nov 12, 2025',         // "Entrou em ..."
  online: true,                   // bolinha verde "Online agora"
  bio: 'Bem-vinda ao meu universo ✨ Bastidores, ensaios e lives privadas toda semana!',

  // Linha de destaque em rosa (como na referência)
  promo: {
    text: '40% OFF na minha página esta semana 🔥',
    linkLabel: 'Saiba Mais',
    link: '#',
  },

  avatar: '/images/creator-avatar.jpg',
  cover: '/images/creator-cover.jpg',
  verified: true,
  stats: { posts: 128, photos: 940, videos: 64 },

  // Card lateral de assinatura (estilo "SUBSCRIPTION" da referência)
  subscription: {
    title: 'Assinatura',
    rows: [
      { label: 'Teste grátis', price: 'R$ 3,00', note: '3 dias depois R$ 26,90/mês', cta: 'Teste grátis' },
      { label: 'Acesso total', price: 'R$ 26,90', note: 'por mês · cancele quando quiser', cta: 'Assinar' },
    ],
    termsLabel: 'Termos de Serviço',
  },

  // Planos (usados no painel de pagamento e no checkout). amount em CENTAVOS.
  plans: [
    { id: 'mensal', label: 'Assinatura Mensal', amount: 2690, description: 'Acesso completo por 30 dias' },
    { id: 'trimestral', label: 'Trimestral', amount: 7990, description: '3 meses com 10% de desconto' },
    { id: 'anual', label: 'Anual', amount: 29900, description: '12 meses — melhor custo-benefício' },
  ],

  // Feed de publicações — text é a legenda, link aparece em azul, time é relativo.
  posts: [
    { id: 1, title: 'Promo relâmpago', type: 'video', image: '/images/post-studio.jpg', imgPos: 'center', locked: true, time: '2 h atrás', likes: 0, comments: 0, text: '72% OFF só pelas próximas 72 min + um mimo! 😉', link: 'https://t.me/seu-canal?s=75' },
    { id: 2, title: 'Ensaio novo', type: 'photo', image: '/images/post-studio.jpg', imgPos: 'top', locked: true, time: '17 h atrás', likes: 0, comments: 0, text: 'Achei que vocês mereciam uma prévia...', link: '' },
    { id: 3, title: 'Bom dia!', type: 'photo', image: '/images/creator-cover.jpg', imgPos: 'left', locked: true, time: '1 d atrás', likes: 12, comments: 3, text: 'Não é que essa wifey missed me? 🥺', link: '' },
    { id: 4, title: 'Minha live', type: 'video', image: '/images/post-studio.jpg', imgPos: 'bottom', locked: true, time: '2 d atrás', likes: 8, comments: 1, text: 'Meu nome favorito é o de vocês 😘', link: '' },
    { id: 5, title: 'Meu cantinho', type: 'photo', image: '/images/post-studio.jpg', imgPos: 'left', locked: false, time: '3 d atrás', likes: 24, comments: 5, text: 'Onde a mágica acontece 🎬', link: '' },
    { id: 6, title: 'Bastidores', type: 'video', image: '/images/creator-cover.jpg', imgPos: 'right', locked: true, time: '5 d atrás', likes: 15, comments: 2, text: 'Vocês pediram e eu atendi...', link: '' },
  ],

  // Banners promocionais entre os posts (como na referência)
  promoBanners: [
    { id: 'b1', name: 'Luna Blue', username: 'lunablue', avatar: '/images/creator-avatar.jpg', thumbs: ['/images/post-studio.jpg', '/images/creator-cover.jpg'] },
  ],

  // A cada quantos posts inserir um banner (0 = nunca)
  bannerEvery: 2,
};
