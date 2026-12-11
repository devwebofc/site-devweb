import React from 'react';
import InfoLayout, { infoStyles as s } from './InfoLayout';
import { routeByKey } from '../../routes';
import equipeImg from '../../assets/images/equipe-devweb-geraldo-bruno-douglas-miqueias.webp';

const SERVICES = [
  {
    icon: '01',
    name: 'Landing pages',
    desc: 'Uma página focada em uma oferta, feita para o visitante chamar você no WhatsApp ou comprar.',
    price: 'R$ 790',
    note: 'em até 2x no cartão',
  },
  {
    icon: '02',
    name: 'Sites institucionais',
    desc: 'Várias páginas para apresentar a empresa, os serviços e a história, prontas para o Google.',
    price: 'R$ 990',
    note: 'em até 2x no cartão',
  },
  {
    icon: '03',
    name: 'Sistemas web',
    desc: 'Plataformas sob medida para organizar agendamentos, clientes, vendas e relatórios.',
    price: 'Sob consulta',
    note: 'orçamento conforme o projeto',
  },
];

const VALUES = [
  {
    title: 'Código sólido',
    desc: 'Sites rápidos, leves e bem construídos, que funcionam de verdade no celular.',
  },
  {
    title: 'Preço combinado antes',
    desc: 'O orçamento é fechado na conversa, antes de começar. Sem surpresa depois.',
  },
  {
    title: 'Você aprova o visual',
    desc: 'Nada de código antes de você ver e aprovar como o projeto vai ficar.',
  },
  {
    title: 'Sem números inventados',
    desc: 'No nosso site e nos sites dos clientes, só entra o que pode ser comprovado.',
  },
];

export const AboutPage: React.FC = () => (
  <InfoLayout
    route={routeByKey('sobre')}
    eyebrow="Sobre a agência"
    title={
      <>
        Presença digital <em>resolvida</em>, do primeiro contato à publicação.
      </>
    }
    lead="A DevWeb é uma agência de criação de sites de Patrocínio-MG. Desenvolvemos landing pages, sites institucionais e sistemas web sob medida para empresas de todo o Brasil."
  >
    <section id="quem-somos">
      <h2>Quem somos</h2>
      <p>
        A DevWeb nasceu da parceria entre dois analistas de sistemas: <strong>Geraldo Bruno</strong>,
        especialista em UX mobile, e <strong>Douglas Miquéias</strong>, especialista em Java e
        backend. Juntos, cuidamos de cada projeto pessoalmente, da primeira conversa até o site no
        ar.
      </p>
      <p>
        Acreditamos que um site é muito mais que um cartão de visitas online: ele precisa ser
        encontrado, passar confiança e transformar visitantes em clientes. É para isso que
        trabalhamos.
      </p>
      <figure className={s.photo}>
        <img
          src={equipeImg}
          alt="Geraldo Bruno e Douglas Miquéias, fundadores da DevWeb"
          width="1100"
          height="705"
          loading="lazy"
        />
        <figcaption>Geraldo Bruno e Douglas Miquéias, fundadores da DevWeb.</figcaption>
      </figure>
    </section>

    <section id="o-que-fazemos">
      <h2>O que fazemos</h2>
      <p>Três tipos de projeto, cada um com um briefing próprio para acertar desde o início:</p>
      <div className={s.cards}>
        {SERVICES.map((sv) => (
          <div className={s.card} key={sv.name}>
            <span className={s.cardIcon} aria-hidden="true">
              {sv.icon}
            </span>
            <h3>{sv.name}</h3>
            <p>{sv.desc}</p>
            <span className={s.price}>
              {sv.price}
              <small>{sv.note}</small>
            </span>
          </div>
        ))}
      </div>
      <p>
        Também criamos o <a href="/#conecta">DevWeb Conecta</a>: uma plaquinha com NFC e QR Code
        que leva o cliente direto para a página digital do seu negócio, com WhatsApp, Instagram,
        Pix, avaliações e localização.
      </p>
    </section>

    <section id="como-trabalhamos">
      <h2>Como trabalhamos</h2>
      <ol className={s.steps}>
        <li>
          <span>
            <strong>Entendemos o seu negócio</strong>
            Seu cliente, sua oferta e o resultado que você espera.
          </span>
        </li>
        <li>
          <span>
            <strong>Você aprova o visual</strong>
            Você vê e aprova o desenho antes de qualquer linha de código.
          </span>
        </li>
        <li>
          <span>
            <strong>Construímos</strong>
            Código limpo, testado e pronto para crescer junto com a empresa.
          </span>
        </li>
        <li>
          <span>
            <strong>Publicamos e acompanhamos</strong>
            Colocamos no ar e ficamos por perto para ajustes e evolução.
          </span>
        </li>
      </ol>
    </section>

    <section id="no-que-acreditamos">
      <h2>No que acreditamos</h2>
      <div className={`${s.cards} ${s.cards2}`}>
        {VALUES.map((v) => (
          <div className={s.card} key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.desc}</p>
          </div>
        ))}
      </div>
    </section>

    <section id="onde-atendemos">
      <h2>Onde atendemos</h2>
      <p>
        Estamos em <strong>Patrocínio, Minas Gerais</strong>, e atendemos empresas de todo o
        Brasil. Todo o processo pode ser feito online: briefing, aprovação do visual, entrega e
        suporte.
      </p>
      <p>
        Ficou com alguma dúvida? Visite a <a href="/central-de-atendimento">Central de Atendimento</a>.
      </p>
    </section>
  </InfoLayout>
);

export default AboutPage;
