// ============================================================
//  CONFIGURAÇÃO EDITÁVEL DO PROTÓTIPO
//  Altere TUDO daqui sem mexer no código das telas.
//  (é só isso que precisa editar pra "virar outro perfil")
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
  // ===== QUEM É =====
  displayName: 'Geovanna Mendez',
  username: 'geovannamendez',
  official: true,                 // selo "OFFICIAL" ao lado do nome
  verified: true,                 // selo azul de verificado
  joined: 'Mar 8, 2025',          // "Entrou em ..."
  online: true,                   // bolinha verde "Online agora"
  location: 'Goiânia · GO 🇧🇷',   // aparece na linha de entrada
  stats: { posts: 214, photos: 1380, videos: 96 },

  bio:
    'Modelo e criadora de conteúdo ✨\n' +
    'Ensaios exclusivos, bastidores das gravações e lives toda quinta às 21h.\n' +
    'Respondo DM de quem é assinante 💬 18+',

  // Tags de conteúdo (aparecem embaixo das estatísticas)
  tags: ['Ensaios', 'Lives semanais', 'Bastidores', 'DM ativa', 'Conteúdo 18+'],

  // Linha de destaque em rosa (como na referência)
  promo: {
    text: '50% OFF na minha página só até domingo 🔥',
    linkLabel: 'Saiba Mais',
    link: '#',
  },

  // ===== FOTOS DO PERFIL =====
  avatar: '/images/creator-avatar.jpg',   // foto de perfil (círculo)
  cover: '/images/creator-cover.jpg',     // banner de capa

  // ===== CARD DE ASSINATURA =====
  subscription: {
    title: 'Assinatura',
    rows: [
      { label: 'Teste grátis', price: 'R$ 1,99', note: '3 dias depois R$ 24,90/mês', cta: 'Testar' },
      { label: 'Acesso total', price: 'R$ 24,90', note: 'por mês · cancele quando quiser', cta: 'Assinar' },
    ],
    termsLabel: 'Termos de Serviço',
  },

  // Planos (usados no painel de pagamento e no checkout). amount em CENTAVOS.
  plans: [
    { id: 'mensal', label: 'Assinatura Mensal', amount: 2490, description: 'Acesso completo por 30 dias' },
    { id: 'trimestral', label: 'Trimestral', amount: 6490, description: '3 meses — economize 13%' },
    { id: 'anual', label: 'Anual', amount: 23900, description: '12 meses — o melhor custo-benefício' },
  ],

  // ===== FEED DE PUBLICAÇÕES =====
  // text é a legenda, link aparece em azul, time é relativo.
  // locked: true = aparece desfocado com cadeado. type: 'photo' | 'video'
  posts: [
    { id: 1, title: 'Ensaio da cobertura', type: 'photo', image: '/images/creator-cover.jpg', imgPos: 'center', locked: true, time: '1 h atrás', likes: 342, comments: 58, text: 'Nem eu acreditei nesse pôr do sol... o ensaio completo tá no feed privado 🌃', link: '' },
    { id: 2, title: 'Live de hoje', type: 'video', image: '/images/post-neon.jpg', imgPos: 'top', locked: true, time: '5 h atrás', likes: 189, comments: 41, text: 'Começou! Quinta de live às 21h, chega cedo que as melhores perguntas saem no início 😉', link: '' },
    { id: 3, title: 'Praia, sol e eu', type: 'photo', image: '/images/post-beach.jpg', imgPos: 'center', locked: true, time: '1 d atrás', likes: 512, comments: 77, text: 'Um dia de folga em Goiânia... quer ver o restante do rolo? 🥥', link: '' },
    { id: 4, title: 'Look do jantar', type: 'photo', image: '/images/post-mirror.jpg', imgPos: 'bottom', locked: true, time: '2 d atrás', likes: 438, comments: 62, text: 'Esse vestido rendeu MUITO assunto. Versão sem roupa de cima? Só no VIP 😌', link: '' },
    { id: 5, title: 'Bom dia, amores', type: 'photo', image: '/images/post-boudoir.jpg', imgPos: 'center', locked: false, time: '3 d atrás', likes: 620, comments: 95, text: 'Começando a semana assim, no conforto ☕ Bom dia pra quem chegou cedo!', link: '' },
    { id: 6, title: 'Bastidores do estúdio', type: 'video', image: '/images/post-studio.jpg', imgPos: 'left', locked: true, time: '5 d atrás', likes: 275, comments: 38, text: '3h de gravação em 1 min. O resultado completo você vê amanhã...', link: 'https://t.me/seu-canal?s=75' },
  ],

  // ===== BANNERS PROMOCIONAIS ENTRE OS POSTS =====
  // (perfil de outra criadora sendo divulgado no meio do feed)
  promoBanners: [
    {
      id: 'b1',
      name: 'Bia Sol',
      username: 'biasol',
      avatar: '/images/post-neon.jpg',
      thumbs: ['/images/post-beach.jpg', '/images/post-mirror.jpg'],
    },
  ],

  // A cada quantos posts inserir um banner (0 = nunca)
  bannerEvery: 2,
};
