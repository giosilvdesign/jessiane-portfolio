/**
 * Conteúdo da landing page.
 * Fonte: "portfolio_marketing_estrategico_midia_paga_consolidado.pdf".
 */

export const profile = {
  name: 'Jessiane Barros',
  firstName: 'Jessiane',
  lastName: 'Barros',
  role: 'Marketing Estratégico & Mídia Paga',
  location: 'Brasil',
  linkedin: 'https://www.linkedin.com/in/jessiane-barros-530a87324',
  // TODO: preencher com os contatos reais
  whatsapp: 'https://wa.me/5500000000000?text=Oi%2C%20Jessiane!%20Vi%20seu%20portf%C3%B3lio.',
  email: 'contato@seudominio.com.br',
} as const;

export const seo = {
  title: 'Jessiane Barros | Marketing Estratégico & Mídia Paga',
  description:
    'Estratégia, comunicação e execução orientadas a objetivos de negócio. Portfólio de Jessiane Barros: posicionamento, mídia paga, embalagens e eventos.',
};

export const nav = [
  { n: "01", label: "Sobre", href: "/#sobre" },
  { n: "02", label: "Projetos", href: "/#projetos" },
  { n: "03", label: "Método", href: "/#metodo" },
  { n: "04", label: "Competências", href: "/#competencias" },
];

export const hero = {
  tagline: 'Estratégia, comunicação e execução orientadas a objetivos de negócio.',
};

/** 01 | Apresentação */
export const positioning = {
  manifesto:
    'Acredito que bons resultados começam muito antes de uma campanha ir ao ar. Começam na compreensão do negócio, nas escolhas estratégicas e no planejamento de cada ação.',
  focus:
    'Atuação em marketing com foco na compreensão do negócio, identificação de oportunidades e conexão entre posicionamento, comunicação e ações orientadas a objetivos. A mídia paga integra esse trabalho como uma ferramenta estratégica, e não como sua única dimensão.',
  about: [
    'Sou profissional de marketing, com experiência em comunicação de marca, planejamento estratégico, mídia paga e desenvolvimento de projetos voltados a objetivos de negócio.',
    'Gosto de entender o que cada negócio precisa, conhecer seu público e identificar oportunidades que muitas vezes vão além da divulgação. A partir dessa visão, busco conectar posicionamento, comunicação e ações de marketing para aproximar marcas das pessoas e dos seus objetivos.',
    'É por isso que uno visão estratégica e capacidade de execução, utilizando o marketing e a mídia paga para transformar oportunidades em ações orientadas a resultados.',
  ],
};

/** 02 | Abordagem */
export const approach = {
  intro: 'Da compreensão do negócio ao acompanhamento dos resultados.',
  steps: [
    {
      n: '01',
      title: 'Compreender',
      text: 'Conhecer o negócio, seus produtos ou serviços, o público e o momento da empresa. Entender o contexto é o ponto de partida para tomar decisões mais coerentes.',
    },
    {
      n: '02',
      title: 'Analisar',
      text: 'Observar o cenário, identificar desafios e reconhecer oportunidades. É nessa etapa que procuro entender o que precisa ser comunicado, desenvolvido ou aprimorado.',
    },
    {
      n: '03',
      title: 'Planejar',
      text: 'Organizar objetivos, mensagens e ações. O planejamento considera o posicionamento da marca, as necessidades do público e os recursos disponíveis, mantendo cada iniciativa conectada a um propósito.',
    },
    {
      n: '04',
      title: 'Executar',
      text: 'Transformar o direcionamento em ações concretas, seja por meio de comunicação, conteúdo, projetos de marca ou campanhas de mídia paga. A escolha dos canais e formatos acompanha o objetivo, e não o contrário.',
    },
    {
      n: '05',
      title: 'Acompanhar',
      text: 'Observar os dados e os resultados, avaliar o desempenho das ações e identificar possibilidades de ajuste. O acompanhamento permite aprender com cada iniciativa e orientar os próximos passos.',
    },
  ],
  closing: ['Estratégia para direcionar.', 'Execução para colocar em prática.', 'Análise para continuar melhorando.'],
};

/** 03 | Conhecimentos */
export const skills = [
  {
    title: 'Marketing e comunicação',
    items: [
      'Planejamento estratégico de comunicação',
      'Posicionamento e construção de marca',
      'Lançamento de produtos',
      'Estratégia de conteúdo',
      'Desenvolvimento de embalagens',
      'Eventos e experiência de marca',
    ],
  },
  {
    title: 'Mídia paga e performance',
    items: [
      'Meta Ads',
      'Google Ads',
      'Estratégia de campanhas',
      'Campanhas de tráfego e engajamento',
      'Distribuição de conteúdo',
      'Análise de métricas e resultados',
      'Identificação de oportunidades de mídia',
    ],
  },
  {
    title: 'CRM e gestão de leads',
    items: [
      'Acompanhamento e análise de leads por CRM',
      'Compreensão da jornada de conversão',
      'Segmentação e direcionamento de leads conforme perfil e potencial de compra',
      'Integração entre marketing e equipe comercial',
      'Direcionamento de oportunidades para vendedores com maior aderência ao perfil do cliente',
    ],
  },
];

export const marqueeWords = ['Posicionamento', 'Meta Ads', 'Google Ads', 'Conteúdo', 'Embalagens', 'Eventos', 'CRM', 'Lançamentos'];

/** 09 | Experiência complementar */
export const experience = {
  company: 'UCIM Franchising',
  role: 'Assistente de Mídias',
  text: [
    'Experiência em comunicação digital e apoio às ações de marketing, com atuação em redes sociais, Google Meu Negócio, campanhas de Meta Ads e Google Ads e acompanhamento de leads.',
    'No acompanhamento por CRM, observava o perfil e o estágio dos contatos para direcionar oportunidades aos profissionais de vendas com maior aderência ao potencial cliente. Essa atuação contribuía para aproximar marketing e equipe comercial, sem envolver o fechamento direto das vendas.',
  ],
  education: [
    { course: 'Marketing — Social Media e Comunicação de Redes Sociais', place: 'Instituto Ubiqua' },
    { course: 'Gestão de Tráfego Pago', place: 'Instituto Mix de Profissões' },
    { course: 'Audiovisual', place: 'Sesc · projeto independente LabMais' },
    { course: 'Fotografia', place: 'Projeto Mulheres em Foco' },
  ],
};
