/**
 * Perguntas do briefing da DevWeb.
 *
 * O fluxo é: etapas comuns de abertura → etapas próprias do tipo de projeto
 * (landing page, site institucional ou sistema web) → etapas comuns de fechamento.
 * Para mudar uma pergunta, edite só este arquivo.
 */

export type ProjectType = 'landing' | 'institucional' | 'sistema';

export type Answers = Record<string, string | string[]>;

export type FieldKind =
  | 'cards' // escolha única em cartões grandes
  | 'chips' // escolha única em etiquetas
  | 'chips-multi' // várias escolhas em etiquetas
  | 'text'
  | 'textarea'
  | 'tel'
  | 'email';

export interface Option {
  label: string;
  value?: string; // quando omitido, usa o próprio label
  icon?: string;
  desc?: string;
}

export interface Field {
  id: string;
  kind: FieldKind;
  label: string;
  /** Rótulo curto usado na mensagem do WhatsApp */
  msg: string;
  options?: Option[];
  required?: boolean;
  placeholder?: string;
  hint?: string;
  /** Mostra o campo só quando a condição é verdadeira */
  showIf?: (a: Answers) => boolean;
}

export interface Step {
  id: string;
  /** Título do bloco na mensagem do WhatsApp */
  section: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  fields: Field[];
}

const opts = (...labels: string[]): Option[] => labels.map((label) => ({ label }));

const has = (a: Answers, id: string, value: string) => {
  const v = a[id];
  return Array.isArray(v) ? v.includes(value) : v === value;
};

/* ------------------------------------------------------------------ */
/* Abertura (todos os tipos)                                          */
/* ------------------------------------------------------------------ */

export const TYPE_STEP: Step = {
  id: 'tipo',
  section: 'Projeto',
  eyebrow: 'Vamos começar',
  title: 'Que tipo de projeto você precisa?',
  subtitle:
    'Cada tipo de projeto tem um briefing próprio, com as perguntas certas para montarmos a sua proposta.',
  fields: [
    {
      id: 'tipo',
      kind: 'cards',
      label: 'Tipo de projeto',
      msg: 'Tipo de projeto',
      required: true,
      options: [
        {
          value: 'landing',
          label: 'Landing page',
          icon: '🚀',
          desc: 'Uma página única focada em uma oferta, campanha ou captação de contatos.',
        },
        {
          value: 'institucional',
          label: 'Site institucional',
          icon: '🏛️',
          desc: 'Site com várias páginas para apresentar a empresa, os serviços e a sua história.',
        },
        {
          value: 'sistema',
          label: 'Sistema web',
          icon: '⚙️',
          desc: 'Plataforma sob medida para organizar processos, clientes, agendamentos ou vendas.',
        },
      ],
    },
  ],
};

const OPENING: Step[] = [
  {
    id: 'segmento',
    section: 'Sobre o negócio',
    eyebrow: 'Sobre o seu negócio',
    title: 'Qual é o segmento do seu negócio?',
    subtitle: 'Isso nos ajuda a calibrar a linguagem, o visual e os padrões da sua área.',
    fields: [
      {
        id: 'segmento',
        kind: 'cards',
        label: 'Segmento',
        msg: 'Segmento',
        required: true,
        options: [
          { label: 'Comércio & Varejo', icon: '🛍️', desc: 'Lojas físicas, comércio local e venda de produtos.' },
          { label: 'Serviços & Consultoria', icon: '💼', desc: 'Advocacia, engenharia, consultores e prestadores de serviço.' },
          { label: 'Saúde & Bem-Estar', icon: '🩺', desc: 'Clínicas, consultórios, estética e psicologia.' },
          { label: 'Gastronomia & Eventos', icon: '☕', desc: 'Restaurantes, cafés, bares e espaços de eventos.' },
          { label: 'Agronegócio & Indústria', icon: '🌱', desc: 'Produtores rurais, máquinas, insumos e cooperativas.' },
          { label: 'Educação & Cursos', icon: '🎓', desc: 'Escolas, cursos livres, professores e treinamentos.' },
          { label: 'Tecnologia & Startups', icon: '⚡', desc: 'Softwares, plataformas digitais e novos negócios.' },
          { label: 'Outro', icon: '✨', desc: 'Meu segmento não está na lista.' },
        ],
      },
      {
        id: 'segmentoOutro',
        kind: 'text',
        label: 'Qual é o seu segmento?',
        msg: 'Segmento (outro)',
        required: true,
        placeholder: 'Ex: pet shop, imobiliária, academia...',
        showIf: (a) => a.segmento === 'Outro',
      },
    ],
  },
  {
    id: 'empresa',
    section: 'Sobre o negócio',
    eyebrow: 'Sobre o seu negócio',
    title: 'Conte um pouco sobre a sua empresa',
    subtitle: 'Quanto mais detalhes, mais certeira fica a proposta.',
    fields: [
      { id: 'empresaNome', kind: 'text', label: 'Nome da empresa ou marca', msg: 'Empresa', required: true, placeholder: 'Ex: Clínica Sorriso' },
      { id: 'cidade', kind: 'text', label: 'Cidade e estado', msg: 'Cidade', placeholder: 'Ex: Patrocínio - MG' },
      {
        id: 'atuacao',
        kind: 'chips',
        label: 'Onde você atende?',
        msg: 'Área de atuação',
        options: opts('Só na minha cidade', 'Na minha região', 'Em todo o Brasil', 'Online / outros países'),
      },
      {
        id: 'oQueFaz',
        kind: 'textarea',
        label: 'O que a sua empresa faz?',
        msg: 'O que faz',
        required: true,
        placeholder: 'Descreva os principais produtos ou serviços.',
      },
      {
        id: 'publico',
        kind: 'textarea',
        label: 'Quem é o seu cliente ideal?',
        msg: 'Cliente ideal',
        placeholder: 'Ex: mulheres de 25 a 45 anos que buscam tratamento estético na região.',
      },
      {
        id: 'diferencial',
        kind: 'textarea',
        label: 'O que diferencia você dos concorrentes?',
        msg: 'Diferenciais',
        placeholder: 'Ex: atendimento em domicílio, 20 anos de experiência, entrega no mesmo dia...',
      },
      {
        id: 'tempoEmpresa',
        kind: 'chips',
        label: 'Há quanto tempo a empresa existe?',
        msg: 'Tempo de empresa',
        options: opts('Ainda vai abrir', 'Menos de 1 ano', '1 a 5 anos', 'Mais de 5 anos'),
      },
    ],
  },
  {
    id: 'presenca',
    section: 'Presença digital atual',
    eyebrow: 'Presença digital',
    title: 'Como está a sua presença online hoje?',
    subtitle: 'Assim sabemos o que aproveitar e o que precisa ser criado do zero.',
    fields: [
      {
        id: 'temSite',
        kind: 'chips',
        label: 'Você já tem site?',
        msg: 'Site atual',
        required: true,
        options: opts('Não tenho site', 'Tenho, mas quero refazer', 'Tenho e quero complementar'),
      },
      {
        id: 'siteAtual',
        kind: 'text',
        label: 'Endereço do site atual',
        msg: 'Endereço do site atual',
        placeholder: 'Ex: www.suaempresa.com.br',
        showIf: (a) => !!a.temSite && a.temSite !== 'Não tenho site',
      },
      {
        id: 'siteProblema',
        kind: 'textarea',
        label: 'O que não funciona no site atual?',
        msg: 'Problemas do site atual',
        placeholder: 'Ex: é lento, não aparece no Google, não funciona bem no celular...',
        showIf: (a) => a.temSite === 'Tenho, mas quero refazer',
      },
      { id: 'instagram', kind: 'text', label: 'Instagram da empresa', msg: 'Instagram', placeholder: '@suaempresa' },
      {
        id: 'outrasRedes',
        kind: 'text',
        label: 'Outras redes ou links',
        msg: 'Outras redes',
        placeholder: 'Facebook, TikTok, LinkedIn, YouTube, perfil no Google...',
      },
      {
        id: 'dominio',
        kind: 'chips',
        label: 'Já tem domínio próprio (ex: suaempresa.com.br)?',
        msg: 'Domínio próprio',
        options: opts('Sim', 'Não', 'Não sei'),
      },
      {
        id: 'dominioNome',
        kind: 'text',
        label: 'Qual é o domínio?',
        msg: 'Domínio',
        placeholder: 'suaempresa.com.br',
        showIf: (a) => a.dominio === 'Sim',
      },
      {
        id: 'identidade',
        kind: 'chips',
        label: 'Tem logotipo e identidade visual?',
        msg: 'Identidade visual',
        options: opts('Sim, logo e cores definidas', 'Só o logotipo', 'Não tenho, preciso criar'),
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Perguntas compartilhadas por mais de um tipo                        */
/* ------------------------------------------------------------------ */

const TEXTOS: Field = {
  id: 'textos',
  kind: 'chips',
  label: 'Textos',
  msg: 'Textos',
  required: true,
  options: opts('Já tenho os textos prontos', 'Tenho uma ideia, preciso de ajuda', 'Preciso que a DevWeb escreva'),
};

const FOTOS: Field = {
  id: 'fotos',
  kind: 'chips',
  label: 'Fotos e vídeos',
  msg: 'Fotos e vídeos',
  required: true,
  options: opts('Tenho fotos profissionais', 'Tenho fotos simples / do celular', 'Não tenho, preciso de imagens'),
};

/* ------------------------------------------------------------------ */
/* Landing page                                                        */
/* ------------------------------------------------------------------ */

const LANDING: Step[] = [
  {
    id: 'lp-objetivo',
    section: 'Landing page: objetivo',
    eyebrow: 'Landing page',
    title: 'Qual é o objetivo da sua landing page?',
    subtitle: 'Uma landing page funciona melhor com um único objetivo claro.',
    fields: [
      {
        id: 'lpObjetivo',
        kind: 'cards',
        label: 'Objetivo',
        msg: 'Objetivo',
        required: true,
        options: [
          { label: 'Gerar contatos no WhatsApp', icon: '💬', desc: 'Levar o visitante a chamar você para pedir orçamento.' },
          { label: 'Vender um produto ou serviço', icon: '🛒', desc: 'Apresentar a oferta e levar direto para a compra.' },
          { label: 'Inscrições em curso ou evento', icon: '🎓', desc: 'Captar inscrições para aula, curso, workshop ou evento.' },
          { label: 'Captar cadastros (leads)', icon: '📋', desc: 'Coletar nome, e-mail e telefone de interessados.' },
          { label: 'Lançamento de produto', icon: '🚀', desc: 'Apresentar uma novidade e gerar expectativa.' },
          { label: 'Divulgar promoção', icon: '🏷️', desc: 'Oferta por tempo limitado ou condição especial.' },
        ],
      },
      {
        id: 'lpAcao',
        kind: 'chips',
        label: 'O que o visitante deve fazer na página?',
        msg: 'Ação principal',
        required: true,
        options: opts('Chamar no WhatsApp', 'Preencher um formulário', 'Comprar / pagar online', 'Agendar um horário', 'Ligar', 'Baixar um material'),
      },
    ],
  },
  {
    id: 'lp-oferta',
    section: 'Landing page: oferta',
    eyebrow: 'Landing page',
    title: 'Fale sobre a oferta',
    subtitle: 'É o coração da página: o que você oferece e por que o cliente deve aceitar.',
    fields: [
      {
        id: 'lpOferta',
        kind: 'textarea',
        label: 'O que será oferecido na página?',
        msg: 'Oferta',
        required: true,
        placeholder: 'Ex: pacote de 10 sessões de fisioterapia com avaliação gratuita.',
      },
      { id: 'lpPreco', kind: 'text', label: 'Preço ou condição especial (se houver)', msg: 'Preço / condição', placeholder: 'Ex: R$ 297 ou 3x sem juros' },
      {
        id: 'lpBeneficios',
        kind: 'textarea',
        label: 'Principais benefícios para o cliente',
        msg: 'Benefícios',
        placeholder: 'O que muda na vida do cliente depois de comprar?',
      },
      {
        id: 'lpObjecoes',
        kind: 'textarea',
        label: 'Que dúvidas ou objeções o cliente costuma ter?',
        msg: 'Objeções comuns',
        placeholder: 'Ex: "é caro", "não tenho tempo", "será que funciona pra mim?"',
      },
      {
        id: 'lpProva',
        kind: 'chips-multi',
        label: 'O que você já tem para mostrar credibilidade?',
        msg: 'Provas de credibilidade',
        options: opts(
          'Depoimentos de clientes',
          'Fotos de resultados / antes e depois',
          'Números e conquistas',
          'Certificados ou prêmios',
          'Clientes ou marcas atendidas',
          'Vídeos',
          'Ainda não tenho'
        ),
      },
    ],
  },
  {
    id: 'lp-trafego',
    section: 'Landing page: divulgação',
    eyebrow: 'Landing page',
    title: 'Como a página vai ser divulgada?',
    subtitle: 'Assim deixamos a página pronta para as campanhas e para medir os resultados.',
    fields: [
      {
        id: 'lpTrafego',
        kind: 'chips-multi',
        label: 'Como os visitantes vão chegar à página?',
        msg: 'Origem dos visitantes',
        required: true,
        options: opts(
          'Anúncios no Instagram / Facebook',
          'Anúncios no Google',
          'Posts nas redes sociais',
          'Lista de WhatsApp ou e-mail',
          'Busca no Google (SEO)',
          'Ainda não sei'
        ),
      },
      {
        id: 'lpAnuncios',
        kind: 'chips',
        label: 'Já investe em anúncios pagos?',
        msg: 'Anúncios pagos',
        options: opts('Sim, já invisto', 'Pretendo começar', 'Não pretendo'),
      },
      {
        id: 'lpGestor',
        kind: 'chips',
        label: 'Quem cuida (ou vai cuidar) dos anúncios?',
        msg: 'Gestão dos anúncios',
        options: opts('Eu mesmo', 'Agência ou gestor de tráfego', 'Ainda não tenho ninguém'),
        showIf: (a) => !!a.lpAnuncios && a.lpAnuncios !== 'Não pretendo',
      },
      {
        id: 'lpIntegracoes',
        kind: 'chips-multi',
        label: 'Ferramentas para conectar à página',
        msg: 'Integrações',
        options: opts(
          'Pixel do Meta',
          'Google Analytics',
          'Google Tag Manager',
          'Conversões do Google Ads',
          'CRM (RD Station, HubSpot...)',
          'Plataforma de pagamento (Hotmart, Kiwify, Mercado Pago...)',
          'E-mail marketing',
          'Não sei, preciso de orientação'
        ),
      },
    ],
  },
  {
    id: 'lp-conteudo',
    section: 'Landing page: conteúdo',
    eyebrow: 'Landing page',
    title: 'O que a página deve mostrar?',
    subtitle: 'Escolha os blocos que fazem sentido. Nós organizamos a ordem que mais converte.',
    fields: [
      {
        id: 'lpSecoes',
        kind: 'chips-multi',
        label: 'Blocos da página',
        msg: 'Blocos da página',
        options: opts(
          'Apresentação da oferta',
          'Benefícios',
          'Como funciona',
          'Depoimentos',
          'Antes e depois / galeria',
          'Vídeo',
          'Sobre você ou a empresa',
          'Perguntas frequentes',
          'Garantia',
          'Bônus',
          'Contador de oferta limitada',
          'Formulário de contato'
        ),
      },
      TEXTOS,
      FOTOS,
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Site institucional                                                  */
/* ------------------------------------------------------------------ */

const INSTITUCIONAL: Step[] = [
  {
    id: 'inst-objetivo',
    section: 'Site institucional: objetivo',
    eyebrow: 'Site institucional',
    title: 'O que o site precisa fazer pela sua empresa?',
    subtitle: 'Escolha o objetivo principal. Os outros também entram no projeto.',
    fields: [
      {
        id: 'instObjetivo',
        kind: 'cards',
        label: 'Objetivo principal',
        msg: 'Objetivo principal',
        required: true,
        options: [
          { label: 'Passar mais credibilidade', icon: '🏆', desc: 'Apresentar a empresa de forma profissional e fechar contratos maiores.' },
          { label: 'Ser encontrado no Google', icon: '🔍', desc: 'Aparecer quando o cliente procura o seu serviço na região.' },
          { label: 'Gerar contatos e orçamentos', icon: '💬', desc: 'Transformar visitantes em pedidos de orçamento.' },
          { label: 'Mostrar portfólio e trabalhos', icon: '🖼️', desc: 'Exibir projetos, cases e resultados.' },
          { label: 'Atrair parceiros ou revendedores', icon: '🤝', desc: 'Apresentar a empresa para parceiros, distribuidores ou investidores.' },
          { label: 'Recrutar profissionais', icon: '👥', desc: 'Divulgar vagas e receber currículos.' },
        ],
      },
      {
        id: 'instObjetivoExtra',
        kind: 'textarea',
        label: 'Algo mais que o site precisa resolver?',
        msg: 'Outros objetivos',
        placeholder: 'Ex: reduzir perguntas repetidas no WhatsApp, mostrar a estrutura da empresa...',
      },
    ],
  },
  {
    id: 'inst-paginas',
    section: 'Site institucional: estrutura',
    eyebrow: 'Site institucional',
    title: 'Quais páginas o site deve ter?',
    subtitle: 'Marque todas que imagina. Se não tiver certeza, a gente ajuda a definir.',
    fields: [
      {
        id: 'instPaginas',
        kind: 'chips-multi',
        label: 'Páginas',
        msg: 'Páginas',
        required: true,
        options: opts(
          'Início',
          'Sobre a empresa',
          'Serviços',
          'Produtos / catálogo',
          'Portfólio / projetos',
          'Equipe',
          'Depoimentos',
          'Blog / notícias',
          'Perguntas frequentes',
          'Contato',
          'Trabalhe conosco',
          'Política de privacidade'
        ),
      },
      {
        id: 'instQtdServicos',
        kind: 'chips',
        label: 'Quantos serviços ou produtos serão apresentados?',
        msg: 'Quantidade de serviços/produtos',
        options: opts('Até 5', '6 a 15', '16 a 50', 'Mais de 50'),
      },
      {
        id: 'instPaginaPorServico',
        kind: 'chips',
        label: 'Cada serviço precisa de uma página própria?',
        msg: 'Página por serviço',
        options: opts('Sim', 'Não', 'Não sei'),
      },
    ],
  },
  {
    id: 'inst-recursos',
    section: 'Site institucional: recursos',
    eyebrow: 'Site institucional',
    title: 'Quais recursos o site precisa ter?',
    subtitle: 'Selecione quantos quiser.',
    fields: [
      {
        id: 'instRecursos',
        kind: 'chips-multi',
        label: 'Recursos',
        msg: 'Recursos',
        options: opts(
          'Botão flutuante de WhatsApp',
          'Formulário de contato',
          'Mapa e localização',
          'Galeria de fotos',
          'Vídeos',
          'Blog com painel para publicar',
          'Catálogo de produtos',
          'Agendamento online',
          'Feed do Instagram',
          'Área restrita para clientes',
          'Site em mais de um idioma',
          'Painel para editar textos e fotos'
        ),
      },
      {
        id: 'instSeoLocal',
        kind: 'chips',
        label: 'Quer aparecer nas buscas do Google na sua cidade?',
        msg: 'SEO local',
        options: opts('Sim, é prioridade', 'Seria bom', 'Não é importante'),
      },
      {
        id: 'instGoogleNegocio',
        kind: 'chips',
        label: 'Tem perfil da empresa no Google (Google Meu Negócio)?',
        msg: 'Perfil no Google',
        options: opts('Sim', 'Não', 'Não sei'),
      },
    ],
  },
  {
    id: 'inst-conteudo',
    section: 'Site institucional: conteúdo',
    eyebrow: 'Site institucional',
    title: 'Conteúdo e concorrência',
    subtitle: 'Saber o que já existe evita retrabalho e acelera a entrega.',
    fields: [
      TEXTOS,
      FOTOS,
      {
        id: 'instConcorrentes',
        kind: 'textarea',
        label: 'Concorrentes ou empresas parecidas com a sua',
        msg: 'Concorrentes',
        placeholder: 'Nomes ou sites. Ex: empresa X (www.empresax.com.br)',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Sistema web                                                         */
/* ------------------------------------------------------------------ */

const SISTEMA: Step[] = [
  {
    id: 'sis-tipo',
    section: 'Sistema: tipo',
    eyebrow: 'Sistema web',
    title: 'Que tipo de sistema você precisa?',
    subtitle: 'Escolha o que mais se aproxima. Os detalhes vêm nas próximas etapas.',
    fields: [
      {
        id: 'sisTipo',
        kind: 'cards',
        label: 'Tipo de sistema',
        msg: 'Tipo de sistema',
        required: true,
        options: [
          { label: 'Agendamento e reservas', icon: '📅', desc: 'Agenda online, horários, reservas e confirmações.' },
          { label: 'Gestão do negócio', icon: '📦', desc: 'Estoque, vendas, pedidos ou financeiro.' },
          { label: 'Clientes e atendimento (CRM)', icon: '👥', desc: 'Cadastro de clientes, histórico e acompanhamento de vendas.' },
          { label: 'Área de membros ou cursos', icon: '🎓', desc: 'Conteúdo exclusivo, aulas e acesso por login.' },
          { label: 'Portal do cliente', icon: '🧾', desc: 'O cliente acompanha pedidos, documentos ou serviços.' },
          { label: 'Plataforma ou marketplace', icon: '🛍️', desc: 'Vários vendedores, prestadores ou usuários se conectando.' },
          { label: 'Painel de indicadores', icon: '📊', desc: 'Relatórios e gráficos para acompanhar resultados.' },
          { label: 'Outro', icon: '✨', desc: 'Meu sistema não se encaixa nessas opções.' },
        ],
      },
      {
        id: 'sisTipoOutro',
        kind: 'text',
        label: 'Que sistema você imagina?',
        msg: 'Tipo de sistema (outro)',
        required: true,
        placeholder: 'Descreva em poucas palavras',
        showIf: (a) => a.sisTipo === 'Outro',
      },
    ],
  },
  {
    id: 'sis-problema',
    section: 'Sistema: processo atual',
    eyebrow: 'Sistema web',
    title: 'Qual problema o sistema vai resolver?',
    subtitle: 'Entender como funciona hoje é o passo mais importante para acertar o sistema.',
    fields: [
      {
        id: 'sisProblema',
        kind: 'textarea',
        label: 'Que problema você quer resolver?',
        msg: 'Problema',
        required: true,
        placeholder: 'Ex: perdemos agendamentos, não sabemos quanto vendemos no mês, retrabalho com planilhas...',
      },
      {
        id: 'sisHoje',
        kind: 'chips-multi',
        label: 'Como isso é feito hoje?',
        msg: 'Como é feito hoje',
        required: true,
        options: opts('Planilhas', 'Papel ou caderno', 'WhatsApp', 'Outro sistema', 'Ainda não é feito'),
      },
      {
        id: 'sisAtual',
        kind: 'text',
        label: 'Qual sistema usam hoje e o que não funciona nele?',
        msg: 'Sistema atual',
        showIf: (a) => has(a, 'sisHoje', 'Outro sistema'),
      },
      {
        id: 'sisFluxo',
        kind: 'textarea',
        label: 'Descreva o passo a passo do processo',
        msg: 'Passo a passo do processo',
        placeholder: 'Ex: o cliente pede pelo WhatsApp → anotamos na planilha → confirmamos o horário → cobramos no dia.',
      },
    ],
  },
  {
    id: 'sis-usuarios',
    section: 'Sistema: usuários',
    eyebrow: 'Sistema web',
    title: 'Quem vai usar o sistema?',
    subtitle: 'Isso define acessos, permissões e o tamanho da estrutura.',
    fields: [
      {
        id: 'sisUsuarios',
        kind: 'chips-multi',
        label: 'Quem vai usar',
        msg: 'Usuários',
        required: true,
        options: opts('Eu / administradores', 'Funcionários', 'Clientes', 'Fornecedores ou parceiros'),
      },
      {
        id: 'sisQtdUsuarios',
        kind: 'chips',
        label: 'Quantas pessoas vão usar?',
        msg: 'Quantidade de usuários',
        required: true,
        options: opts('1 a 5', '6 a 20', '21 a 100', 'Mais de 100'),
      },
      {
        id: 'sisPerfis',
        kind: 'chips',
        label: 'Pessoas diferentes devem ver coisas diferentes (níveis de acesso)?',
        msg: 'Níveis de acesso',
        options: opts('Sim', 'Não', 'Não sei'),
      },
      {
        id: 'sisDispositivo',
        kind: 'chips',
        label: 'Onde o sistema vai ser usado?',
        msg: 'Dispositivos',
        required: true,
        options: opts('Principalmente no computador', 'Principalmente no celular', 'Nos dois'),
      },
    ],
  },
  {
    id: 'sis-funcoes',
    section: 'Sistema: funcionalidades',
    eyebrow: 'Sistema web',
    title: 'O que o sistema precisa fazer?',
    subtitle: 'Marque tudo o que imagina. Depois priorizamos juntos o que entra primeiro.',
    fields: [
      {
        id: 'sisFuncoes',
        kind: 'chips-multi',
        label: 'Funcionalidades',
        msg: 'Funcionalidades',
        required: true,
        options: opts(
          'Login e cadastro de usuários',
          'Cadastro de clientes',
          'Agenda e calendário',
          'Controle financeiro',
          'Controle de estoque',
          'Pedidos e vendas',
          'Relatórios e gráficos',
          'Gerar PDF (orçamentos, recibos, contratos)',
          'Avisos por e-mail ou WhatsApp',
          'Pagamentos online',
          'Envio de arquivos e documentos',
          'Emissão de nota fiscal',
          'Importar e exportar planilhas'
        ),
      },
      {
        id: 'sisIntegracoes',
        kind: 'textarea',
        label: 'Precisa se conectar a outros sistemas? Quais?',
        msg: 'Integrações',
        placeholder: 'Ex: ERP, Mercado Pago, Google Agenda, API do WhatsApp...',
      },
      {
        id: 'sisMigracao',
        kind: 'chips',
        label: 'Há dados para trazer de planilhas ou de outro sistema?',
        msg: 'Migração de dados',
        options: opts('Sim', 'Não', 'Não sei'),
      },
      {
        id: 'sisEntrega',
        kind: 'chips',
        label: 'Como prefere começar?',
        msg: 'Formato de entrega',
        options: opts('Versão essencial primeiro e evoluir depois', 'Sistema completo de uma vez', 'Quero orientação'),
      },
      {
        id: 'sisReferencia',
        kind: 'textarea',
        label: 'Conhece algum sistema parecido com o que você quer?',
        msg: 'Sistemas de referência',
        placeholder: 'Nome ou link e o que gosta nele.',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Fechamento (todos os tipos)                                         */
/* ------------------------------------------------------------------ */

export const CONTACT_STEP_ID = 'contato';

const CLOSING: Step[] = [
  {
    id: 'visual',
    section: 'Visual',
    eyebrow: 'Visual e identidade',
    title: 'Qual estilo visual combina com você?',
    subtitle: 'Escolha o que mais se aproxima do que você imagina.',
    fields: [
      {
        id: 'estilo',
        kind: 'cards',
        label: 'Estilo',
        msg: 'Estilo',
        required: true,
        options: [
          { label: 'Minimalista e sofisticado', icon: '✨', desc: 'Tipografia refinada, bastante respiro e ar premium.' },
          { label: 'Tecnológico e moderno', icon: '⚡', desc: 'Contraste marcante, interações e sensação de inovação.' },
          { label: 'Corporativo e sólido', icon: '🏛️', desc: 'Confiança imediata, clareza e organização.' },
          { label: 'Autoral e acolhedor', icon: '🎨', desc: 'Fotos reais, identidade própria e proximidade.' },
        ],
      },
      { id: 'cores', kind: 'text', label: 'Cores da marca ou que você prefere', msg: 'Cores', placeholder: 'Ex: azul-marinho e dourado' },
      { id: 'evitar', kind: 'text', label: 'Algo que você NÃO quer no visual?', msg: 'Evitar no visual', placeholder: 'Ex: nada muito colorido' },
      {
        id: 'referencias',
        kind: 'textarea',
        label: 'Sites ou páginas que você gosta (links)',
        msg: 'Referências',
        placeholder: 'Cole os links e diga o que gosta em cada um.',
      },
    ],
  },
  {
    id: 'prazo',
    section: 'Prazo e investimento',
    eyebrow: 'Prazo e investimento',
    title: 'Para quando e com qual investimento?',
    subtitle: 'Com isso montamos uma proposta que cabe no seu momento.',
    fields: [
      {
        id: 'prazo',
        kind: 'chips',
        label: 'Para quando você precisa?',
        msg: 'Prazo',
        required: true,
        options: opts('O quanto antes (até 15 dias)', 'Em até 1 mês', 'Em 2 a 3 meses', 'Sem pressa'),
      },
      {
        id: 'dataImportante',
        kind: 'text',
        label: 'Tem alguma data importante?',
        msg: 'Data importante',
        placeholder: 'Ex: lançamento em 10/03, evento no fim do mês...',
      },
      {
        id: 'investimento',
        kind: 'chips',
        label: 'Quanto pretende investir?',
        msg: 'Investimento',
        required: true,
        options: opts('Até R$ 1.000', 'R$ 1.000 a R$ 3.000', 'R$ 3.000 a R$ 10.000', 'Acima de R$ 10.000', 'Prefiro receber uma proposta'),
      },
      {
        id: 'pagamento',
        kind: 'chips',
        label: 'Forma de pagamento preferida',
        msg: 'Pagamento',
        options: opts('Pix', 'Cartão de crédito', 'Boleto', 'A combinar'),
      },
      {
        id: 'suporte',
        kind: 'chips',
        label: 'Depois de pronto, quer suporte e manutenção mensal?',
        msg: 'Suporte mensal',
        options: opts('Sim, quero', 'Talvez, quero entender', 'Não, vou cuidar sozinho'),
      },
      {
        id: 'decisor',
        kind: 'chips',
        label: 'Quem decide sobre o projeto?',
        msg: 'Quem decide',
        options: opts('Eu decido', 'Decido com sócio(s)', 'Outra pessoa decide'),
      },
    ],
  },
  {
    id: CONTACT_STEP_ID,
    section: 'Contato',
    eyebrow: 'Quase pronto',
    title: 'Como podemos falar com você?',
    subtitle:
      'Ao enviar, o briefing completo segue para o WhatsApp da DevWeb e a gente retorna com a proposta do seu projeto.',
    fields: [
      { id: 'nome', kind: 'text', label: 'Seu nome', msg: 'Nome', required: true, placeholder: 'Ex: Ana Silva' },
      { id: 'whatsapp', kind: 'tel', label: 'WhatsApp com DDD', msg: 'WhatsApp', required: true, placeholder: '(34) 99999-9999' },
      { id: 'email', kind: 'email', label: 'E-mail', msg: 'E-mail', placeholder: 'voce@suaempresa.com.br' },
      {
        id: 'horario',
        kind: 'chips',
        label: 'Melhor horário para falarmos',
        msg: 'Melhor horário',
        options: opts('Manhã', 'Tarde', 'Noite', 'Qualquer horário'),
      },
      {
        id: 'origem',
        kind: 'chips',
        label: 'Como conheceu a DevWeb?',
        msg: 'Como conheceu',
        options: opts('Instagram', 'Google', 'Indicação', 'Plaquinha / QR Code', 'Outro'),
      },
      {
        id: 'observacoes',
        kind: 'textarea',
        label: 'Quer acrescentar mais alguma coisa?',
        msg: 'Observações',
        placeholder: 'Qualquer detalhe que ajude a entender o seu projeto.',
      },
    ],
  },
];

const SPECIFIC: Record<ProjectType, Step[]> = {
  landing: LANDING,
  institucional: INSTITUCIONAL,
  sistema: SISTEMA,
};

export const PROJECT_LABEL: Record<ProjectType, string> = {
  landing: 'Landing page',
  institucional: 'Site institucional',
  sistema: 'Sistema web',
};

/** Sequência completa de etapas para o tipo escolhido */
export function buildFlow(type?: ProjectType): Step[] {
  if (!type) return [TYPE_STEP];
  return [TYPE_STEP, ...OPENING, ...SPECIFIC[type], ...CLOSING];
}

export const isVisible = (field: Field, a: Answers) => !field.showIf || field.showIf(a);

export const isFilled = (v: Answers[string] | undefined) =>
  Array.isArray(v) ? v.length > 0 : !!v && v.trim().length > 0;

/** Valida uma etapa; devolve a mensagem de erro de cada campo inválido */
export function validateStep(step: Step, a: Answers): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const field of step.fields) {
    if (!isVisible(field, a)) continue;
    const v = a[field.id];
    if (field.required && !isFilled(v)) {
      errors[field.id] = field.kind.startsWith('chips') || field.kind === 'cards' ? 'Escolha uma opção.' : 'Preencha este campo.';
      continue;
    }
    if (typeof v === 'string' && v.trim()) {
      if (field.kind === 'email' && !/^\S+@\S+\.\S+$/.test(v.trim())) errors[field.id] = 'Confira o e-mail.';
      if (field.kind === 'tel' && v.replace(/\D/g, '').length < 10) errors[field.id] = 'Informe o número com DDD.';
    }
  }
  return errors;
}

/** Monta a mensagem do WhatsApp só com as perguntas respondidas */
export function buildMessage(type: ProjectType, a: Answers): string {
  const flow = buildFlow(type).filter((s) => s.id !== TYPE_STEP.id);
  // Contato primeiro, para a DevWeb ver logo quem enviou
  const ordered = [...flow.filter((s) => s.id === CONTACT_STEP_ID), ...flow.filter((s) => s.id !== CONTACT_STEP_ID)];

  const lines: string[] = [
    'Olá, DevWeb! Acabei de preencher o briefing no site.',
    '',
    `*BRIEFING: ${PROJECT_LABEL[type].toUpperCase()}*`,
  ];

  let lastSection = '';
  for (const step of ordered) {
    const answered = step.fields.filter((f) => isVisible(f, a) && isFilled(a[f.id]));
    if (!answered.length) continue;
    if (step.section !== lastSection) {
      lines.push('', `*▸ ${step.section.toUpperCase()}*`);
      lastSection = step.section;
    }
    for (const f of answered) {
      const v = a[f.id];
      if (Array.isArray(v)) {
        lines.push(`*${f.msg}:*`, ...v.map((item) => `• ${item}`));
      } else {
        lines.push(`*${f.msg}:* ${v.trim()}`);
      }
    }
  }
  return lines.join('\n');
}
