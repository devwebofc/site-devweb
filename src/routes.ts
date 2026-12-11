/**
 * Páginas do site. Cada rota vira um HTML pré-renderizado próprio no build
 * (dist/<slug>.html), com título, descrição, canonical e sitemap próprios.
 */
export type RouteKey = 'home' | 'sobre' | 'cookies' | 'privacidade' | 'atendimento';

export interface RouteInfo {
  key: RouteKey;
  path: string;
  /** Nome curto (menu, rodapé, breadcrumb) */
  label: string;
  title: string;
  description: string;
  /** Tipo schema.org da página */
  schemaType: 'WebPage' | 'AboutPage' | 'ContactPage';
}

export const ROUTES: RouteInfo[] = [
  {
    key: 'home',
    path: '/',
    label: 'Início',
    title: 'Criação de Sites Profissionais e Landing Pages | DevWeb',
    description:
      'Criação de sites, landing pages e sistemas web em Patrocínio-MG e todo o Brasil. Sites rápidos, responsivos e prontos para o Google. A partir de R$ 790.',
    schemaType: 'WebPage',
  },
  {
    key: 'sobre',
    path: '/sobre',
    label: 'Sobre a agência',
    title: 'Sobre a DevWeb | Agência de Criação de Sites em Patrocínio-MG',
    description:
      'Conheça a DevWeb, agência de Patrocínio-MG que cria landing pages, sites institucionais e sistemas web sob medida para empresas de todo o Brasil.',
    schemaType: 'AboutPage',
  },
  {
    key: 'atendimento',
    path: '/central-de-atendimento',
    label: 'Central de Atendimento',
    title: 'Central de Atendimento | DevWeb',
    description:
      'Fale com a DevWeb: orçamento de novo projeto, suporte ao seu site, alterações no DevWeb Conecta, pagamentos e privacidade. Atendimento pelo WhatsApp e e-mail.',
    schemaType: 'ContactPage',
  },
  {
    key: 'privacidade',
    path: '/politica-de-privacidade',
    label: 'Política de Privacidade',
    title: 'Política de Privacidade | DevWeb',
    description:
      'Saiba quais dados pessoais a DevWeb coleta, como usa e protege essas informações e como exercer seus direitos previstos na LGPD.',
    schemaType: 'WebPage',
  },
  {
    key: 'cookies',
    path: '/politica-de-cookies',
    label: 'Política de Cookies',
    title: 'Política de Cookies | DevWeb',
    description:
      'Entenda como o site da DevWeb usa cookies e armazenamento local no navegador e como você pode gerenciar essas preferências.',
    schemaType: 'WebPage',
  },
];

export const routeByKey = (key: RouteKey) => ROUTES.find((r) => r.key === key)!;

/** Descobre a página a partir do caminho da URL (aceita barra final e .html) */
export function resolveRoute(pathname: string): RouteInfo {
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  return ROUTES.find((r) => r.path === clean) ?? ROUTES[0];
}
