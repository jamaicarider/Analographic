export type MediaItem = { type: 'image' | 'video'; src?: string; poster?: string };

export type Project = {
  slug: string;
  title: string;
  client: string;
  services: string[];
  serviceLine: string;
  summary: string;
  description: string;
  media: MediaItem[]; // home: usa as 5 primeiras | página interna: até 21
  sections?: { title: string; paragraphs: string[] }[];
  credits?: { role: string; name: string; href?: string }[];
  closing?: string;
};

export const STRIP_LIMIT = 5;
export const PROJECT_LIMIT = 21;

const nflProject: Project = {
  slug: 'projeto-2',
  title: 'Welcome × NFL',
  client: 'NFL x Welcome Sunny Garments',
  services: ['Graphic Design', 'Illustration', 'Creative Copy'],
  serviceLine: 'Graphic Design, Illustration & Creative Copy',
  summary: 'Estampas vintage para a colaboração Welcome × NFL durante a International Series no Rio de Janeiro.',
  description:
    'Uma série de estampas desenvolvidas para a colaboração Welcome × NFL, durante a International Series, realizada no Rio de Janeiro em 2026. O projeto explora releituras vintage do universo do futebol americano, resgatando referências gráficas, elementos históricos e a estética esportiva de outras épocas em uma linguagem contemporânea.',
  credits: [
    { role: 'Designed by', name: 'analographic.co', href: 'https://www.instagram.com/analographic.co/' },
    { role: 'Graphic Design', name: 'Rob Abreu & Pedro Miceli' },
    { role: 'Illustration & Creative Copy', name: 'Rob Abreu' },
    { role: 'Photography', name: 'Pedro Miceli' },
    { role: 'Model', name: 'Matheus Batis' },
  ],
  media: Array.from({ length: 10 }, (_, i) => ({
    type: 'image' as const,
    src: `/projetos/nfl/nfl_${i + 1}.jpg`,
  })),
};

const patersonProject: Project = {
  slug: 'projeto-3',
  title: 'Paterson League',
  client: 'Paterson League',
  services: ['Creative Direction', 'Graphic Design', 'Illustration', 'Creative Copy', 'Product Development'],
  serviceLine: 'Creative Direction, Graphic Design, Illustration, Creative Copy & Product Development',
  summary: 'Coleção de tênis que equilibra referências clássicas e irreverência gráfica.',
  description:
    'A partir do universo criativo da Paterson League, marca americana que explora o tênis como uma de suas principais referências, desenvolvemos uma coleção que traduz o esporte em uma linguagem gráfica própria.\n\nO projeto reúne estampas, shorts e bonés, explorando diferentes interpretações do imaginário do tênis. Entre gráficos de impacto, releituras de referências clássicas e intervenções de caráter mais ácido, buscamos equilibrar tradição e irreverência.\n\nCom uma paleta inspirada em tons naturais, a coleção estabelece uma estética esportiva atemporal, enquanto as composições gráficas adicionam personalidade e uma leitura contemporânea à identidade da marca.',
  credits: [
    { role: 'Designed by', name: 'analographic.co', href: 'https://www.instagram.com/analographic.co/' },
    { role: 'Graphic Design', name: 'Rob Abreu' },
    { role: 'Creative Direction', name: 'Rob Abreu' },
    { role: 'Illustration & Creative Copy', name: 'Rob Abreu' },
    { role: 'Product Development', name: 'Rob Abreu & Pedro Mota' },
    { role: 'Photography', name: 'Robson Saka' },
  ],
  media: [
    'pt_estampa_2.jpg',
    'pt_estampa_3.jpg',
    'pt_estampa_4.jpg',
    'pt_estampa.jpg',
    'pt_estampa_5.jpg',
    'ps_01.jpg',
    'ps_02.jpg',
    'ps_03.jpg',
    'ps_3.jpg',
    'ps_4.jpg',
    'ps_5.jpg',
    'ps_6.jpg',
    'ps_7.jpg',
    'ps_8.jpg',
    'ps_9.jpg',
    'ps_10.jpg',
    'ps_11.jpg',
    'ps_12.jpg',
    'ps_13.jpg',
    'ps_14.jpg',
    'ps_16.jpg',
  ].map((filename) => ({ type: 'image' as const, src: `/projetos/paterson/${filename}` })),
};

const dodProject: Project = {
  slug: 'projeto-4',
  title: 'DOD Alfaiataria',
  client: 'DOD Alfaiataria',
  services: ['Graphic Design', 'Illustration', 'Creative Copy', 'Product Development'],
  serviceLine: 'Graphic Design, Illustration, Creative Copy & Product Development',
  summary: 'Uma parceria criativa de estampas, grafismos e produtos para a DOD Alfaiataria.',
  description:
    'Uma parceria criativa que explora diferentes possibilidades dentro do universo da DOD Alfaiataria. Ao longo dos projetos, o estúdio desenvolveu uma variedade de soluções gráficas e visuais para a marca, incluindo estampas, grafismos para adesivos, rapports para tecidos e desenvolvimento gráfico de produtos.\n\nEntre os trabalhos, destacam-se projetos especiais, como uma cápsula inspirada na obra de Tarsila do Amaral, além de coleções regulares e produtos desenvolvidos para o cotidiano da marca. Um trabalho que conecta pesquisa visual, experimentação gráfica e desenvolvimento de produto em diferentes escalas.',
  credits: [
    { role: 'Designed by', name: 'analographic.co', href: 'https://www.instagram.com/analographic.co/' },
    { role: 'Graphic Design', name: 'Rob Abreu' },
    { role: 'Illustration & Creative Copy', name: 'Rob Abreu' },
    { role: 'Photography', name: 'DOD Alfaiataria' },
    { role: 'Model', name: 'Curadoria DOD Alfaiataria' },
  ],
  media: [
    ...[
      'dod_12.jpg',
      'dod_13.jpg',
      'dod_16.jpg',
      'dod_14.jpg',
      'dod_1.jpg',
      'dod_2.jpg',
      'dod_3.jpg',
      'dod_4.jpg',
      'dod_5.jpg',
      'dod_6.jpg',
      'dod_7.jpg',
      'dod_8.jpg',
      'dod_11.jpg',
      'dod_15.jpg',
    ].map((filename) => ({ type: 'image' as const, src: `/projetos/Dod/${filename}` })),
    { type: 'video', src: '/projetos/Dod/dod_gif.mp4' },
  ],
};

const dionisioProject: Project = {
  slug: 'jovem-dionisio',
  title: 'Ontem Eu Tinha Certeza, Hoje Eu Tenho Mais',
  client: 'Jovem Dionisio',
  services: ['Art Direction', 'Graphic Design', 'Illustration', 'Product Development'],
  serviceLine: 'Art Direction, Graphic Design, Illustration & Product Development',
  summary: 'Uma identidade visual que parte do figurino para construir o universo gráfico do álbum.',
  description:
    'Para o álbum “Ontem Eu Tinha Certeza, Hoje Eu Tenho Mais”, da banda Jovem Dionisio, desenvolvemos uma identidade visual que parte do figurino para construir todo o universo gráfico do projeto.\n\nO figurino foi pensado como ponto de partida dessa narrativa, com peças dinâmicas que permitem diferentes composições e combinações. Os acabamentos foram trabalhados manualmente, criando desgastes e marcas de uso que remetem ao ambiente de uma oficina e reforçam o conceito do projeto.\n\nA partir da ideia da oficina, surgiu também a referência à tartaruga, inspirada no nome fictício do espaço: Caldeiraria Tartaruga. Essa figura passou a integrar o imaginário visual do álbum, conectando figurino, conceito e linguagem gráfica.\n\nCom essas referências, desenvolvemos a identidade gráfica da banda, incluindo logos, assinatura visual e elementos gráficos próprios do álbum, criando uma linguagem que conecta todos os pontos do projeto.',
  credits: [
    { role: 'Designed by', name: 'analographic.co', href: 'https://www.instagram.com/analographic.co/' },
    { role: 'Art Direction, Graphic Design & Illustration', name: 'Rob Abreu' },
    { role: 'Creative Direction', name: 'Felipe Fonseca' },
    { role: 'Creative Copy', name: 'Jovem Dionisio' },
    { role: 'Product Development', name: 'Rob Abreu & Lorenza Oliveira' },
    { role: 'Photography', name: 'Fernando Mendes' },
  ],
  media: [
    ...[
      'jd_.jpg',
      'jd_0.jpg',
      'jd_4.jpg',
      'jd_1.jpg',
      'jd_2.jpg',
      'jd_3.jpg',
      'jd_5.jpg',
      'jd_6.jpg',
      'jd_6_b.jpg',
      'jd_7.jpg',
      'jd_8.jpg',
      'jd_9.jpg',
      'jd_11.jpg',
      'jd_12.jpg',
      'jd_13.jpg',
      'jd_14.jpg',
      'jd_15.jpg',
    ].map((filename) => ({ type: 'image' as const, src: `/projetos/dionisio/${filename}` })),
    { type: 'video', src: '/projetos/dionisio/jd_16.mp4', poster: '/projetos/dionisio/jd_0.jpg' },
  ],
};

const salProject: Project = {
  slug: 'sal-garopaba',
  title: 'Oceane-se',
  client: 'S.A.L Garopaba',
  services: ['Graphic Design', 'Illustration', 'Creative Copy'],
  serviceLine: 'Graphic Design, Illustration & Creative Copy',
  summary: 'Onde o rio encontra o mar, novas paisagens e possibilidades surgem.',
  description:
    'Foi a partir dessa ideia que desenvolvemos a coleção para a SAL Garopaba. Guiado pelo conceito “Oceane-se”, o projeto é um convite à transformação: abraçar a própria natureza, acolher o desconhecido e permitir-se transbordar.\n\nCom mais de 12 anos de trajetória, a marca já faz parte da identidade de Garopaba. Nossa proposta foi traduzir essa essência em uma coleção de estampas que conecta mar, memória e natureza por meio de uma linguagem gráfica contemporânea.',
  sections: [
    {
      title: 'Linguagem Visual',
      paragraphs: [
        'A coleção foi construída por meio da combinação de diferentes técnicas gráficas, buscando criar uma linguagem visual orgânica e autoral. Ilustrações, lettering, colagens e experimentações com scanner foram utilizadas para explorar texturas, formas e imperfeições que remetem ao encontro entre o rio e o mar.',
        'Cada elemento foi desenvolvido para ampliar o conceito da coleção, transformando referências naturais em composições gráficas que equilibram expressão manual e refinamento visual.',
      ],
    },
  ],
  credits: [
    { role: 'Designed by', name: 'analographic.co', href: 'https://www.instagram.com/analographic.co/' },
    { role: 'Graphic Design', name: 'Rob Abreu' },
    { role: 'Illustration & Creative Copy', name: 'Rob Abreu' },
    { role: 'Photography / Videos', name: 'Studio Enredo' },
  ],
  closing: 'Thank you!',
  media: [
    {
      type: 'video',
      src: '/projetos/sal/Filme%20SAL%20Oceane_se%20horizontal.mp4',
      poster: '/projetos/sal/CAPA_08.png',
    },
    { type: 'image', src: '/projetos/sal/capa_1.png' },
    ...Array.from({ length: 13 }, (_, i) => ({
      type: 'image' as const,
      src: `/projetos/sal/CAPA_${String(i + 1).padStart(2, '0')}.png`,
    })),
    { type: 'image', src: '/projetos/sal/behance-sal.gif' },
  ],
};

export const projects: Project[] = [
  dionisioProject,
  nflProject,
  salProject,
  dodProject,
  patersonProject,
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
