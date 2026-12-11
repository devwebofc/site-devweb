import { SITE } from './siteConfig';
import { QA } from '../pages/home/data/faq';
import { SUPPORT_FAQ } from '../pages/info/supportData';
import { RouteInfo, ROUTES } from '../routes';

const stripHtml = (html: string) => html.replace(/<[^>]+>/g, '');

const SERVICES = [
  {
    name: 'Criação de landing pages',
    description:
      'Página única, focada em uma oferta, com carregamento rápido, leitura perfeita no celular e pronta para campanhas no Instagram e no Google.',
  },
  {
    name: 'Criação de sites institucionais',
    description:
      'Site com várias páginas que apresenta a empresa, os serviços e a história, com estrutura pensada para aparecer nas buscas.',
  },
  {
    name: 'Desenvolvimento de sistemas web',
    description:
      'Sistemas que rodam no navegador e centralizam cadastros, agendamentos e relatórios, feitos sob medida para o processo do negócio.',
  },
];

const faqPage = (id: string, items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  '@id': id,
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: stripHtml(item.a) },
  })),
});

/** Grafo JSON-LD (schema.org) de cada página. */
export function buildStructuredData(route: RouteInfo = ROUTES[0]) {
  const org = `${SITE.url}/#organization`;
  const website = `${SITE.url}/#website`;
  const isHome = route.path === '/';
  const pageUrl = isHome ? `${SITE.url}/` : `${SITE.url}${route.path}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        '@id': org,
        name: SITE.name,
        legalName: SITE.legalName,
        slogan: SITE.slogan,
        description: SITE.description,
        url: `${SITE.url}/`,
        logo: `${SITE.url}/logo.png`,
        image: `${SITE.url}/og-image.jpg`,
        telephone: SITE.telephone,
        email: SITE.email,
        priceRange: SITE.priceRange,
        address: { '@type': 'PostalAddress', ...SITE.address },
        areaServed: SITE.areaServed.map((name) => ({ '@type': 'Place', name })),
        founder: SITE.founders.map((name) => ({ '@type': 'Person', name })),
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: SITE.telephone,
          email: SITE.email,
          contactType: 'sales',
          availableLanguage: 'Portuguese',
          areaServed: 'BR',
        },
        ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Serviços de desenvolvimento web',
          itemListElement: SERVICES.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.name,
              description: s.description,
              provider: { '@id': org },
              areaServed: 'BR',
            },
          })),
        },
      },
      {
        '@type': 'WebSite',
        '@id': website,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: 'pt-BR',
        publisher: { '@id': org },
      },
      {
        '@type': route.schemaType,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: route.title,
        description: route.description,
        inLanguage: 'pt-BR',
        isPartOf: { '@id': website },
        about: { '@id': org },
        primaryImageOfPage: { '@type': 'ImageObject', url: `${SITE.url}/og-image.jpg` },
        ...(isHome
          ? {}
          : {
              breadcrumb: {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Início', item: `${SITE.url}/` },
                  { '@type': 'ListItem', position: 2, name: route.label, item: pageUrl },
                ],
              },
            }),
      },
      ...(isHome ? [faqPage(`${SITE.url}/#faq`, QA)] : []),
      ...(route.key === 'atendimento' ? [faqPage(`${pageUrl}#faq`, SUPPORT_FAQ)] : []),
    ],
  };
}
