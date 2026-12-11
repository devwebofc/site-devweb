import React from 'react';
import InfoLayout, { infoStyles as s, whatsappLink } from './InfoLayout';
import { routeByKey } from '../../routes';
import { SITE } from '../../seo/siteConfig';
import { SUPPORT_FAQ } from './supportData';

const TOPICS = [
  {
    icon: '01',
    title: 'Novo projeto',
    desc: 'Quer um site, landing page ou sistema? Preencha o briefing e receba a proposta.',
    href: '/#briefing',
    action: 'Preencher briefing',
  },
  {
    icon: '02',
    title: 'Suporte ao meu site',
    desc: 'Algo não está funcionando ou precisa de ajuste no site que fizemos para você.',
    message: 'Olá, DevWeb! Sou cliente e preciso de suporte no meu site.',
    action: 'Pedir suporte',
  },
  {
    icon: '03',
    title: 'Alteração no Conecta',
    desc: 'Mudar link, telefone, foto ou informação da sua página do DevWeb Conecta.',
    message: 'Olá, DevWeb! Quero fazer uma alteração na minha página do DevWeb Conecta.',
    action: 'Pedir alteração',
  },
  {
    icon: '04',
    title: 'Pagamentos',
    desc: 'Dúvidas sobre parcelas, mensalidade do Conecta Premium ou comprovantes.',
    message: 'Olá, DevWeb! Tenho uma dúvida sobre pagamento.',
    action: 'Falar sobre pagamento',
  },
];

export const SupportPage: React.FC = () => (
  <InfoLayout
    route={routeByKey('atendimento')}
    eyebrow="Central de Atendimento"
    title={
      <>
        Como podemos <em>ajudar</em>?
      </>
    }
    lead="Escolha o assunto e fale direto com a gente. Atendemos pelo WhatsApp e por e-mail, para clientes e para quem quer começar um projeto."
    hideCta
  >
    <section id="assuntos">
      <h2>Escolha o assunto</h2>
      <div className={s.cards}>
        {TOPICS.map((t) => (
          <a
            key={t.title}
            className={s.card}
            href={t.href ?? whatsappLink(t.message!)}
            {...(t.href ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
          >
            <span className={s.cardIcon} aria-hidden="true">
              {t.icon}
            </span>
            <h3>{t.title}</h3>
            <p>{t.desc}</p>
            <span className={s.cardLink}>{t.action} →</span>
          </a>
        ))}
      </div>
    </section>

    <section id="canais">
      <h2>Canais de atendimento</h2>
      <div className={s.cards}>
        <a className={s.card} href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">
          <h3>WhatsApp</h3>
          <p>(34) 99731-5975</p>
          <span className={s.cardLink}>Abrir conversa →</span>
        </a>
        <a className={s.card} href={`mailto:${SITE.email}`}>
          <h3>E-mail</h3>
          <p>{SITE.email}</p>
          <span className={s.cardLink}>Enviar e-mail →</span>
        </a>
        <a
          className={s.card}
          href="https://www.instagram.com/devwebofc/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>Instagram</h3>
          <p>@devwebofc</p>
          <span className={s.cardLink}>Ver perfil →</span>
        </a>
      </div>
    </section>

    <section id="agilizar">
      <h2>Para agilizar o seu atendimento</h2>
      <ul>
        <li>Diga o nome da sua empresa e, se já for cliente, o endereço do seu site ou página.</li>
        <li>Explique o que aconteceu ou o que precisa mudar, com o máximo de detalhes.</li>
        <li>Envie prints da tela, textos e imagens prontos, quando houver.</li>
        <li>Para orçamento, o <a href="/#briefing">briefing</a> é o caminho mais rápido.</li>
      </ul>
    </section>

    <section id="duvidas" className={s.faq}>
      <h2>Perguntas frequentes</h2>
      {SUPPORT_FAQ.map((item) => (
        <details key={item.q}>
          <summary>{item.q}</summary>
          <div>
            <p>{item.a}</p>
          </div>
        </details>
      ))}
      <p style={{ marginTop: 20 }}>
        Veja também a <a href="/politica-de-privacidade">Política de Privacidade</a> e a{' '}
        <a href="/politica-de-cookies">Política de Cookies</a>.
      </p>
    </section>
  </InfoLayout>
);

export default SupportPage;
