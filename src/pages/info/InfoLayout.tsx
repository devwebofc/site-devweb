import React from 'react';
import styles from './InfoLayout.module.css';
import { RouteInfo } from '../../routes';
import { SITE } from '../../seo/siteConfig';

export interface TocItem {
  id: string;
  label: string;
}

interface InfoLayoutProps {
  route: RouteInfo;
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  /** Data da última atualização (páginas de política) */
  updated?: string;
  toc?: TocItem[];
  /** Esconde o bloco de chamada final */
  hideCta?: boolean;
  children: React.ReactNode;
}

export const whatsappLink = (message: string) =>
  `${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

/** Estrutura comum das páginas internas (Sobre, Políticas, Atendimento) */
export const InfoLayout: React.FC<InfoLayoutProps> = ({
  route,
  eyebrow,
  title,
  lead,
  updated,
  toc,
  hideCta,
  children,
}) => (
  <main id="topo" className={styles.page}>
    <header className={styles.hero}>
      <div className={styles.wrap}>
        <nav aria-label="Você está em" className={styles.crumbs}>
          <ol>
            <li>
              <a href="/">Início</a>
            </li>
            <li aria-current="page">{route.label}</li>
          </ol>
        </nav>
        <span className={styles.eyebrow}>{eyebrow}</span>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.lead}>{lead}</p>
        {updated && <p className={styles.updated}>Última atualização: {updated}</p>}
      </div>
    </header>

    <div className={`${styles.wrap} ${toc ? styles.withToc : ''}`}>
      {toc && (
        <aside className={styles.toc} aria-label="Nesta página">
          <span className={styles.tocTitle}>Nesta página</span>
          <ol>
            {toc.map((t) => (
              <li key={t.id}>
                <a href={`#${t.id}`}>{t.label}</a>
              </li>
            ))}
          </ol>
        </aside>
      )}
      <article className={styles.prose}>{children}</article>
    </div>

    {!hideCta && (
      <section className={styles.cta} aria-labelledby="cta-title">
        <div className={styles.wrap}>
          <div className={styles.ctaBox}>
            <div>
              <h2 id="cta-title">Vamos tirar o seu projeto do papel?</h2>
              <p>Conte o que o seu negócio precisa. A gente responde com um plano e um prazo.</p>
            </div>
            <div className={styles.ctaActions}>
              <a className={`${styles.btn} ${styles.btnGrad}`} href="/#briefing">
                Preencher briefing
              </a>
              <a
                className={styles.btn}
                href={whatsappLink('Olá, DevWeb! Vim pelo site e quero falar sobre um projeto.')}
                target="_blank"
                rel="noopener noreferrer"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    )}
  </main>
);

export { styles as infoStyles };
export default InfoLayout;
