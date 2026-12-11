/**
 * Cases do portfólio.
 * Fonte: "portfolio_marketing_estrategico_midia_paga_consolidado.pdf" (seção Projetos).
 * Para adicionar um case, copie um objeto do array: a home e a página do case
 * se atualizam sozinhas.
 */

export interface Metric {
  value: string;
  label: string;
}

export interface CaseSection {
  label: string;
  /** Parágrafos */
  body?: string[];
  /** Lista; "title" é opcional (aparece em destaque antes do texto) */
  items?: { title?: string; text: string }[];
}

export interface CaseStudy {
  slug: string;
  number: string;
  title: string;
  /** Linha de apoio do PDF */
  discipline: string;
  tags: string[];
  /** Capa tipográfica usada no índice e no topo do case */
  cover: { kind: 'stat'; value: string; label: string } | { kind: 'words'; words: string[] };
  /** Seções antes dos resultados */
  sections: CaseSection[];
  results?: { title: string; metrics: Metric[] }[];
  resultsNote?: string;
  /** Seções depois dos resultados */
  after?: CaseSection[];
  demonstrates: string;
}

export const cases: CaseStudy[] = [
  {
    slug: 'honda-cg-50-anos',
    number: '01',
    title: 'Honda CG 50 anos',
    discipline: 'Comunicação institucional e estratégia de mídia paga.',
    tags: ['Roteiro e direção', 'Meta Ads', 'Institucional'],
    cover: { kind: 'stat', value: '566.261', label: 'pessoas alcançadas' },
    sections: [
      {
        label: 'O contexto',
        body: [
          'A Honda CG completou 50 anos de história no Brasil. A data representava uma oportunidade relevante para desenvolver uma comunicação institucional que conectasse a MHX a esse marco do mercado de motocicletas.',
        ],
      },
      {
        label: 'O raciocínio estratégico',
        body: [
          'A proposta foi aproveitar a história da CG para comunicar algo maior sobre a MHX: a capacidade de oferecer soluções para diferentes necessidades do motociclista, independentemente do modelo, ano ou montadora.',
          'O conceito conectou a primeira geração da CG à mais recente, mostrando a presença da MHX nessa trajetória e reforçando sua capacidade de acompanhar as transformações do mercado. A narrativa também incorporou a transição entre o antigo e o novo garoto-propaganda da marca, utilizando a ideia de passar o bastão para representar continuidade e movimento.',
        ],
      },
      {
        label: 'Comunicação e execução',
        body: [
          'Fui responsável pela construção do roteiro e pela direção do vídeo, conduzindo a narrativa a partir do conceito definido. Após a publicação orgânica, planejei duas campanhas com objetivos complementares:',
        ],
        items: [
          {
            title: 'Tráfego para o perfil',
            text: 'Aproveitar o potencial de conversão do Instagram para atrair visitantes e ampliar a base de seguidores.',
          },
          {
            title: 'Engajamento com foco em ThruPlay',
            text: 'Ampliar a distribuição do vídeo e levar a mensagem institucional a um público mais amplo em todo o Brasil.',
          },
        ],
      },
    ],
    results: [
      {
        title: 'Resultados das campanhas',
        metrics: [
          { value: '68.413', label: 'ThruPlays' },
          { value: '566.261', label: 'pessoas alcançadas' },
          { value: '3.002', label: 'visitas ao perfil' },
          { value: '907', label: 'seguidores gerados' },
        ],
      },
    ],
    resultsNote:
      'A campanha de tráfego também registrou 61.779 pessoas alcançadas. O vídeo ultrapassou 1,1 milhão de visualizações, somando distribuição orgânica e paga. Esse total não representa exclusivamente o resultado dos anúncios.',
    demonstrates:
      'A capacidade de transformar uma oportunidade de mercado em uma narrativa institucional e conectar a comunicação à estratégia de mídia. O trabalho envolveu definir objetivos distintos para o conteúdo e direcionar cada campanha de acordo com sua finalidade.',
  },
  {
    slug: 'reaproveitamento-motions-3d',
    number: '02',
    title: 'Reaproveitamento de motions 3D',
    discipline: 'Estratégia de mídia para conteúdos técnicos.',
    tags: ['Mídia paga', 'Tráfego para perfil', 'Conteúdo técnico'],
    cover: { kind: 'stat', value: '1.461', label: 'seguidores gerados' },
    sections: [
      {
        label: 'A oportunidade',
        body: [
          'Dois motions 3D de produtos já estavam disponíveis, mas tinham pouca visibilidade no perfil. Os vídeos apresentavam os componentes de forma técnica e visual, com potencial para despertar interesse e atrair público para a página da marca.',
        ],
      },
      {
        label: 'A estratégia',
        body: [
          'Identifiquei a oportunidade de reaproveitar esses materiais em campanhas de tráfego para o perfil do Instagram. As duas campanhas seguiram o mesmo objetivo e foram realizadas no mesmo período.',
        ],
      },
    ],
    results: [
      {
        title: 'Resultados consolidados',
        metrics: [
          { value: '3.321', label: 'visitas ao perfil' },
          { value: '1.461', label: 'seguidores gerados' },
          { value: '177.192', label: 'impressões' },
        ],
      },
      {
        title: 'Desempenho por conteúdo',
        metrics: [
          { value: '2.085', label: 'visitas — engrenagem do balanceiro' },
          { value: '897', label: 'seguidores — engrenagem do balanceiro' },
          { value: '1.236', label: 'visitas — extrator de pino' },
          { value: '564', label: 'seguidores — extrator de pino' },
        ],
      },
    ],
    resultsNote:
      'As publicações somaram aproximadamente 239 mil visualizações. Esse número considera o desempenho dos conteúdos e não deve ser interpretado como visualizações exclusivamente atribuídas aos anúncios.',
    demonstrates:
      'A capacidade de reconhecer potencial em materiais já existentes, identificar uma oportunidade de distribuição e utilizar mídia paga para ampliar o alcance de conteúdos com objetivo definido.',
  },
  {
    slug: 'bucha-de-balanca-trilha',
    number: '03',
    title: 'Bucha de Balança Trilha',
    discipline: 'Estratégia de comunicação de produto.',
    tags: ['Briefing', 'Conteúdo de produto', 'Motion 3D'],
    cover: { kind: 'words', words: ['Teaser', 'Motion 3D', 'Carrossel'] },
    sections: [
      {
        label: 'O desafio',
        body: [
          'Comunicar um diferencial técnico de forma acessível, ajudando o público a compreender a configuração do produto e as diferenças entre alternativas disponíveis.',
        ],
      },
      {
        label: 'A construção da comunicação',
        body: [
          'Fui responsável pelo briefing e pela ideia de comunicação, estruturada em uma sequência de conteúdos com funções complementares:',
        ],
        items: [
          { title: 'Teaser', text: 'Despertar curiosidade e preparar o público para conhecer o produto.' },
          {
            title: 'Motion 3D',
            text: 'Apresentar visualmente a configuração com duas buchas e quatro rolamentos de agulhas, explicando a distribuição dos componentes e sua relação com estabilidade e desgaste.',
          },
          {
            title: 'Carrossel',
            text: 'Contextualizar a opção de dois rolamentos e explicar que a escolha da configuração depende da aplicação e das características desejadas.',
          },
        ],
      },
      {
        label: 'O cuidado na abordagem',
        body: [
          'A comunicação não tratou uma configuração como universalmente superior. A proposta foi explicar as diferenças e ajudar o público a compreender que existem soluções adequadas a necessidades e aplicações distintas.',
        ],
      },
    ],
    demonstrates:
      'A capacidade de transformar características técnicas em uma narrativa visual e didática, organizando diferentes formatos de conteúdo em uma sequência com propósito.',
  },
  {
    slug: 'desenvolvimento-de-embalagens',
    number: '04',
    title: 'Desenvolvimento estratégico de embalagens',
    discipline: 'Pesquisa, direcionamento e acompanhamento criativo.',
    tags: ['Pesquisa', 'Briefing criativo', 'Embalagem'],
    cover: { kind: 'words', words: ['Pesquisa', 'Briefing', 'Validação'] },
    sections: [
      {
        label: 'O contexto',
        body: [
          'O desenvolvimento de embalagens envolve mais do que a criação visual. Cada projeto precisa considerar o produto, seu público, o posicionamento, a apresentação no mercado e as informações necessárias para sua comercialização.',
        ],
      },
      {
        label: 'Minha atuação',
        body: [
          'A partir do nome do produto e da estrutura de impressão disponibilizada, conduzo uma etapa de pesquisa e direcionamento que inclui:',
        ],
        items: [
          { text: 'Pesquisa de embalagens concorrentes e referências de mercado.' },
          { text: 'Levantamento de tendências, requisitos legais e informações relevantes do produto.' },
          { text: 'Identificação de diferenciais e pontos de valor que podem ser comunicados.' },
          { text: 'Construção do briefing para orientar o desenvolvimento visual.' },
          { text: 'Acompanhamento das propostas e avaliação da solução apresentada.' },
          { text: 'Encaminhamento para validação técnica e conferência fiscal pelas áreas responsáveis.' },
        ],
      },
      {
        label: 'Exemplo de aplicação',
        body: [
          'No projeto do kit de cilindro TRX420, identifiquei que a apresentação da embalagem não comunicava adequadamente a percepção de valor esperada para o produto. A proposta foi aprimorar sua apresentação com uma solução de adesivo e cinta, aproveitando a estrutura existente em vez de propor uma reformulação completa.',
        ],
      },
    ],
    demonstrates:
      'Pesquisa aplicada, capacidade de construir direcionamentos criativos a partir de informações técnicas e atenção à experiência de apresentação do produto no mercado.',
  },
  {
    slug: 'consultor-nota-10',
    number: '05',
    title: 'Consultor Nota 10',
    discipline: 'Comunicação de marca e execução de evento.',
    tags: ['Evento', 'Experiência de marca', 'Produção'],
    cover: { kind: 'words', words: ['Espaço', 'Telas de LED', 'Exposição'] },
    sections: [
      {
        label: 'O contexto',
        body: [
          'O evento foi uma oportunidade de aproximar as marcas do público do setor e apresentar produtos em um ambiente de contato direto com profissionais e participantes do mercado.',
        ],
      },
      {
        label: 'Minha participação',
        body: [
          'Atuei em conjunto com a equipe na preparação do espaço e na organização da apresentação das marcas e dos produtos. Minha participação envolveu:',
        ],
        items: [
          { text: 'Apoio na preparação e montagem do espaço.' },
          { text: 'Organização de materiais de comunicação, incluindo telas de LED.' },
          { text: 'Apoio à exposição de motocicletas e peças, incluindo uma moto com carenagem explodida em parceria com a equipe técnica.' },
          { text: 'Acompanhamento das atividades durante os dias de evento.' },
          { text: 'Apoio na organização final, desmontagem e acondicionamento dos materiais.' },
        ],
      },
    ],
    demonstrates:
      'Vivência prática na execução de eventos, cuidado com a apresentação das marcas e colaboração com diferentes áreas para transformar o planejamento em uma experiência presencial.',
  },
];

export const getCaseBySlug = (slug: string) => cases.find((c) => c.slug === slug);
