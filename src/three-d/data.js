// Conteudo do portfolio 3D. Midia em public/3d/ (gerada por scripts/prep-3d-assets.sh
// a partir da pasta Portfolio_3D). Textos em pt/en em T3D; o idioma vem do
// LanguageContext do site principal (salvo no navegador, vale nas duas paginas).

export const CONTACT = {
  whatsapp: {
    pt: 'https://wa.me/5511965189569?text=Ol%C3%A1%20Lucas%2C%20vi%20seu%20portf%C3%B3lio%203D%20e%20queria%20um%20or%C3%A7amento.',
    en: 'https://wa.me/5511965189569?text=Hi%20Lucas%2C%20I%20saw%20your%203D%20portfolio%20and%20would%20like%20a%20quote.',
  },
  whatsappLabel: '(11) 96518-9569',
  email: 'lukkascomics@gmail.com',
  github: 'https://github.com/louketa',
};

// Redes do Pato Ensina (botoes em destaque na secao do mascote e no rodape)
export const SOCIAL = [
  { id: 'youtube', label: 'YouTube', handle: '@pato.ensina', href: 'https://www.youtube.com/@pato.ensina',
    className: 'bg-[#ff0033] hover:shadow-[0_8px_30px_rgba(255,0,51,0.45)]' },
  { id: 'instagram', label: 'Instagram', handle: '@pato.ensina', href: 'https://www.instagram.com/pato.ensina/',
    className: 'bg-gradient-to-r from-[#f58529] via-[#dd2a7b] to-[#8134af] hover:shadow-[0_8px_30px_rgba(221,42,123,0.45)]' },
];

const m = (f) => `/3d/monza/${f}.webp`;
const p = (f) => `/3d/pato/${f}.webp`;
const r = (f) => `/3d/roqueiro/${f}.webp`;
const c = (f) => `/3d/cenarios/${f}.webp`;
const s = (f) => `/3d/shotgun/${f}.webp`;

export const MEDIA = {
  shotgun: {
    video: '/3d/shotgun/shotgun_orbit.mp4',
    poster: s('shotgun_orbit'),
    gallery: ['shotgun650_hero', 'shotgun650_lateral', 'shotgun650_tras34', 'shotgun650_motor'].map(s),
    // pinturas do seletor (render real de cada uma); hex/gloss so desenham a bolinha
    colors: [
      ['azul_plasma', '#1747b8', 0.55], ['branco_stencil', '#e9e7e1', 0.7], ['verde_drill', '#4b5530', 0.15],
      ['cinza_sheetmetal', '#6f7173', 0.35], ['vermelho_cereja', '#9c0a14', 0.55], ['preto_fosco', '#1a1a1a', 0.1],
      ['verde_ingles', '#0f4a2a', 0.5], ['laranja_queimado', '#c8540c', 0.55],
    ].map(([id, hex, gloss]) => ({ id, hex, gloss, src: `/3d/shotgun/cores/cor_${id}.webp` })),
  },
  monza: {
    video: '/3d/monza/monza_rua.mp4',
    poster: m('monza_rua'),
    gallery: ['monza_rua_frente34', 'monza_rua_tras34', 'monza_rua_farol', 'monza_rua_baixo',
      'monza_still_frente34', 'monza_still_tras34', 'monza_still_farol', 'monza_still_baixo'].map(m),
  },
  pato: {
    models: { cabelo: '/3d/models/pato_gabi.glb', base: '/3d/models/pato_homem.glb' },
    showcase: '/3d/pato/showcase.mp4',
    showcasePoster: p('showcase'),
    gallery: ['g1_tq', 'g2_Celebrate_f', 'g2_HeartEyes_f', 'g2_Cry_f', 'g2_Shock_f', 'g2_KO_f',
      's1_DealWithIt_f', 's1_TongueOut_f', 'g1_back'].map(p),
    poses: ['gabi_padrao', 'gabi_pensando', 'gabi_comemorando', 'homem_olhando'].map(p),
  },
  roqueiro: {
    clips: [
      { src: '/3d/roqueiro/abertura_moto.mp4', poster: r('abertura_moto') },
      { src: '/3d/roqueiro/fecho.mp4', poster: r('04_fecho_pato_roqueiro') },
    ],
    stills: ['01_chegando_de_moto', '02_pato_roqueiro_desce', '03b_oculos_no_rosto_consoles',
      '04_fecho_pato_roqueiro', '05_fecho_oculos_escuros'].map(r),
  },
  cenarios: ['praia-por-do-sol', 'cidade-neon', 'gpu-pc', 'hacker', 'lua-crateras', 'lua-espada'].map(c),
};

// junta caminhos e legendas na ordem
export const zip = (srcs, alts) => srcs.map((src, i) => ({ src, alt: alts[i] || '' }));

// nome do clipe no .glb, na ordem dos botoes
export const CLIPS = ['Idle', 'Walk', 'Celebrate', 'Thinking', 'HeadTurn', 'HeartEyes', 'StarEyes', 'LaughCry',
  'Cry', 'Angry', 'Shock', 'TongueOut', 'Hypnotized', 'KO', 'DealWithIt'];

export const T3D = {
  pt: {
    nav: { home: 'Início', shotgun: 'Shotgun 650', pato: 'Mascote', monza: 'Monza', moto: 'Moto', services: 'Serviços', contact: 'Contato' },
    loader: 'Lucas Moreira · 3D',
    hero: {
      kicker: 'Portfólio 3D · Lucas Moreira',
      words: ['Modelo,', 'animo', 'e', 'deixo', 'pronto', 'pra', 'imprimir.'],
      sub: 'Motos e veículos fotorrealistas, mascotes, cenas e peças para impressão 3D, feitos no Blender e em código. Do esboço ao arquivo final.',
      cta: 'Pedir orçamento',
      scroll: 'rolar',
    },
    skills: ['Blender', 'Cycles', 'Modelagem', 'Rigging', 'Animação', 'Python no Blender', 'Three.js', 'Impressão 3D', 'Arquivos STL', 'Renderização', 'Iluminação', 'Remotion'],
    shotgun: {
      kicker: 'Destaque · Moto · Fotorrealismo',
      title: 'Royal Enfield Shotgun 650',
      desc: 'Modelada no Blender, peça por peça, a partir das medidas reais: entre-eixos de 1465 mm, cáster de 25,3°, rodas 18/17 e uma corrente com 112 elos de verdade. Renderizada em Cycles numa praça de Canary Wharf, em Londres, com a cidade refletida no cromo e na pintura.',
      video: 'Volta de 360° em torno da Shotgun 650',
      gallery: ['Frente três quartos', 'Perfil', 'Traseira três quartos', 'Close do motor bicilíndrico'],
      pick: 'Escolha a cor',
      colors: ['Azul Plasma', 'Branco Stencil', 'Verde Drill', 'Cinza Sheetmetal', 'Vermelho Cereja', 'Preto Fosco', 'Verde Inglês', 'Laranja Queimado'],
      stats: [['112', 'elos na corrente'], ['1465 mm', 'entre-eixos real'], ['100%', 'feita em código']],
    },
    pato: {
      kicker: 'Personagem · 16 animações',
      title: 'Mascote do Pato Ensina',
      desc: 'O apresentador do canal Pato Ensina. Modelado, com esqueleto e animado no Blender via script Python: 16 animações, de andar e comemorar a olhos de coração e nocaute. Exportado em GLB, ele roda nos vídeos do canal e aqui mesmo, no seu navegador. Gira ele aí.',
      viewer: {
        models: { cabelo: 'Com cabelo', base: 'Sem cabelo' },
        pick: 'Clique numa animação',
        loading: 'carregando o pato 3D...',
        drag: 'arraste para girar',
        stats: [['16', 'animações'], ['2', 'variações'], ['.glb', 'pronto p/ web']],
        clips: ['Parado', 'Andando', 'Comemorando', 'Pensando', 'Olhando', 'Apaixonado', 'Deslumbrado', 'Chorando de rir',
          'Chorando', 'Bravo', 'Chocado', 'Língua de fora', 'Hipnotizado', 'Nocaute', 'Óculos escuros'],
      },
      follow: 'Siga o Pato Ensina',
      video: 'As 16 expressões do mascote',
      gallery: ['Três quartos', 'Comemorando', 'Olhos de coração', 'Chorando', 'Chocado', 'Nocaute', 'Sem cabelo, óculos escuros', 'Sem cabelo, língua de fora', 'De costas'],
      poses: ['Pose padrão', 'Pensando', 'Comemorando', 'Olhando'],
    },
    monza: {
      kicker: 'Veículo · Fotorrealismo',
      title: 'Chevrolet Monza Tubarão GLS 1995',
      desc: 'Modelado do zero no Blender a partir de fotos de referência, com materiais, iluminação e câmera pensados como num ensaio de carro. Renderizado em Cycles, em estúdio e numa rua com iluminação de HDRI.',
      video: 'Animação do Monza na rua',
      gallery: ['Rua, frente três quartos', 'Rua, traseira três quartos', 'Rua, farol', 'Rua, ângulo baixo', 'Estúdio, frente três quartos', 'Estúdio, traseira três quartos', 'Estúdio, farol', 'Estúdio, ângulo baixo'],
    },
    moto: {
      kicker: 'Cena 3D em código',
      title: 'O pato roqueiro e a moto',
      desc: 'Abertura do vídeo do canal sobre GTA 6 no PC: o mascote chega numa moto clássica, desce de peruca loira e jaqueta de couro e põe os óculos escuros ao lado de um PS5, um Xbox e um PC. Moto, roupas, consoles e pôr do sol foram modelados em código com Three.js; o ronco e o rock foram sintetizados.',
      clips: ['Abertura: chegada de moto', 'Fecho do vídeo'],
      stripKicker: 'Quadro a quadro',
      stripTitle: ['Cenas do', 'pato roqueiro'],
      stripHint: 'Continue rolando →',
      stills: ['Chegando de moto', 'Descendo da moto', 'Óculos escuros e os consoles', 'Fecho com o pato roqueiro', 'Fecho de óculos escuros'],
      sound: 'som', mute: 'mudo',
    },
    cenarios: {
      kicker: 'Cenários para miniaturas',
      title: 'Cenários 3D',
      desc: 'Cenários feitos em código (Three.js) para as capas dos vídeos do canal: um estilo visual consistente para cada tema.',
      gallery: ['Praia ao pôr do sol', 'Cidade neon', 'Placa de vídeo', 'Cena hacker', 'Lua com crateras', 'Lua e espada'],
    },
    services: {
      hw: 'Renders e IA rodam localmente, na minha máquina:',
      kicker: 'O que eu faço',
      title: 'Do esboço ao arquivo final.',
      items: [
        ['Peças para impressão 3D', 'Chaveiros, brindes e peças personalizadas a partir da sua logo ou ideia, entregues em STL pronto para fatiar, separado por cor quando a impressora é multicolor.', 'STL'],
        ['Mascotes e personagens', 'Personagem modelado, com esqueleto e expressões, pronto para vídeo, redes sociais ou site interativo.', 'GLB · Rig'],
        ['Renders e visualização', 'Imagens e vídeos fotorrealistas de produto, veículo ou cena, com iluminação e câmera pensadas para vender.', 'Cycles'],
        ['Animação e vídeo', 'Animações curtas para Reels e YouTube, do modelo 3D ao vídeo final editado.', 'MP4'],
      ],
      steps: [
        ['Briefing', 'Você manda a referência, a logo ou a ideia, e o uso final.'],
        ['Esboço', 'Primeira versão rápida, com renders para aprovar a direção.'],
        ['Ajustes', 'Rodadas de ajuste até ficar do jeito certo.'],
        ['Entrega', 'Arquivos finais: STL, GLB, imagens ou vídeo.'],
      ],
    },
    contact: {
      title: 'Bora tirar sua ideia do papel?',
      sub: 'Manda a referência que eu te devolvo um esboço e o orçamento.',
    },
    footer: 'Portfólio de desenvolvimento',
    zoom: 'Ampliar', close: 'Fechar', prev: 'Anterior', next: 'Próxima',
  },
  en: {
    nav: { home: 'Home', shotgun: 'Shotgun 650', pato: 'Mascot', monza: 'Monza', moto: 'Bike', services: 'Services', contact: 'Contact' },
    loader: 'Lucas Moreira · 3D',
    hero: {
      kicker: '3D Portfolio · Lucas Moreira',
      words: ['I', 'model,', 'animate', 'and', 'make', 'it', 'print-ready.'],
      sub: 'Photorealistic bikes and vehicles, mascots, scenes and 3D-printable parts, built in Blender and in code. From the first sketch to the final file.',
      cta: 'Get a quote',
      scroll: 'scroll',
    },
    skills: ['Blender', 'Cycles', 'Modeling', 'Rigging', 'Animation', 'Blender Python', 'Three.js', '3D printing', 'STL files', 'Rendering', 'Lighting', 'Remotion'],
    shotgun: {
      kicker: 'Featured · Motorcycle · Photorealism',
      title: 'Royal Enfield Shotgun 650',
      desc: 'Modeled in Blender, part by part, from the real dimensions: 1465 mm wheelbase, 25.3° rake, 18/17 wheels and a chain with 112 real links. Rendered in Cycles on a plaza in Canary Wharf, London, with the city reflected in the chrome and the paint.',
      video: '360° turn around the Shotgun 650',
      gallery: ['Front three quarters', 'Profile', 'Rear three quarters', 'Twin-cylinder engine close-up'],
      pick: 'Pick a color',
      colors: ['Plasma Blue', 'Stencil White', 'Drill Green', 'Sheetmetal Grey', 'Cherry Red', 'Matte Black', 'British Green', 'Burnt Orange'],
      stats: [['112', 'chain links'], ['1465 mm', 'real wheelbase'], ['100%', 'built in code']],
    },
    pato: {
      kicker: 'Character · 16 animations',
      title: 'The Pato Ensina mascot',
      desc: 'The host of the Pato Ensina channel. Modeled, rigged and animated in Blender with Python scripts: 16 animations, from walking and celebrating to heart eyes and knockout. Exported as GLB, it runs in the channel\'s videos and right here in your browser. Give it a spin.',
      viewer: {
        models: { cabelo: 'With hair', base: 'No hair' },
        pick: 'Click an animation',
        loading: 'loading the 3D duck...',
        drag: 'drag to rotate',
        stats: [['16', 'animations'], ['2', 'variants'], ['.glb', 'web-ready']],
        clips: ['Idle', 'Walking', 'Celebrating', 'Thinking', 'Looking', 'In love', 'Starstruck', 'Laughing tears',
          'Crying', 'Angry', 'Shocked', 'Tongue out', 'Hypnotized', 'Knockout', 'Deal with it'],
      },
      follow: 'Follow Pato Ensina',
      video: 'The mascot\'s 16 expressions',
      gallery: ['Three quarters', 'Celebrating', 'Heart eyes', 'Crying', 'Shocked', 'Knockout', 'No hair, sunglasses', 'No hair, tongue out', 'From behind'],
      poses: ['Default pose', 'Thinking', 'Celebrating', 'Looking'],
    },
    monza: {
      kicker: 'Vehicle · Photorealism',
      title: 'Chevrolet Monza GLS 1995',
      desc: 'Modeled from scratch in Blender from reference photos, with materials, lighting and camera planned like a car photo shoot. Rendered in Cycles, in a studio and on a street lit by an HDRI.',
      video: 'Monza street animation',
      gallery: ['Street, front three quarters', 'Street, rear three quarters', 'Street, headlight', 'Street, low angle', 'Studio, front three quarters', 'Studio, rear three quarters', 'Studio, headlight', 'Studio, low angle'],
    },
    moto: {
      kicker: '3D scene in code',
      title: 'The rocker duck and the bike',
      desc: 'Opening of the channel\'s video about GTA 6 on PC: the mascot rides in on a classic motorcycle, gets off in a blond wig and leather jacket and puts on sunglasses next to a PS5, an Xbox and a PC. Bike, clothes, consoles and sunset were modeled in code with Three.js; the engine roar and the rock track were synthesized.',
      clips: ['Opening: bike arrival', 'Video ending'],
      stripKicker: 'Frame by frame',
      stripTitle: ['Scenes of the', 'rocker duck'],
      stripHint: 'Keep scrolling →',
      stills: ['Riding in', 'Getting off the bike', 'Sunglasses and the consoles', 'Ending with the rocker duck', 'Ending with sunglasses'],
      sound: 'sound', mute: 'mute',
    },
    cenarios: {
      kicker: 'Thumbnail backdrops',
      title: '3D backdrops',
      desc: 'Backdrops built in code (Three.js) for the channel\'s video covers: one consistent visual style per topic.',
      gallery: ['Beach at sunset', 'Neon city', 'Graphics card', 'Hacker scene', 'Cratered moon', 'Moon and sword'],
    },
    services: {
      hw: 'Renders and AI run locally, on my own machine:',
      kicker: 'What I do',
      title: 'From sketch to final file.',
      items: [
        ['3D-printable parts', 'Keychains, giveaways and custom parts from your logo or idea, delivered as slice-ready STL, split by color for multicolor printers.', 'STL'],
        ['Mascots and characters', 'A modeled character with a rig and expressions, ready for video, social media or an interactive website.', 'GLB · Rig'],
        ['Renders and visualization', 'Photorealistic images and videos of products, vehicles or scenes, with lighting and camera made to sell.', 'Cycles'],
        ['Animation and video', 'Short animations for Reels and YouTube, from the 3D model to the final edited video.', 'MP4'],
      ],
      steps: [
        ['Brief', 'You send the reference, logo or idea, and where it will be used.'],
        ['Sketch', 'A quick first version, with renders to approve the direction.'],
        ['Tweaks', 'Rounds of changes until it is right.'],
        ['Delivery', 'Final files: STL, GLB, images or video.'],
      ],
    },
    contact: {
      title: 'Ready to bring your idea to life?',
      sub: 'Send me a reference and I\'ll get back with a sketch and a quote.',
    },
    footer: 'Development portfolio',
    zoom: 'Enlarge', close: 'Close', prev: 'Previous', next: 'Next',
  },
};
