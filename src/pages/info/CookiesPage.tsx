import React from 'react';
import InfoLayout, { infoStyles as s } from './InfoLayout';
import { routeByKey } from '../../routes';
import { SITE } from '../../seo/siteConfig';
import { POLICY_UPDATED } from './PrivacyPage';

const TOC = [
  { id: 'o-que-sao', label: 'O que são cookies' },
  { id: 'o-que-usamos', label: 'O que este site usa' },
  { id: 'terceiros', label: 'Serviços de terceiros' },
  { id: 'gerenciar', label: 'Como gerenciar' },
  { id: 'alteracoes', label: 'Alterações' },
  { id: 'contato', label: 'Contato' },
];

export const CookiesPage: React.FC = () => (
  <InfoLayout
    route={routeByKey('cookies')}
    eyebrow="Privacidade"
    title="Política de Cookies"
    lead="Aqui explicamos o que fica salvo no seu navegador quando você visita o site da DevWeb, para que serve e como você pode controlar isso."
    updated={POLICY_UPDATED}
    toc={TOC}
  >
    <section id="o-que-sao">
      <h2>1. O que são cookies</h2>
      <p>
        Cookies são pequenos arquivos que um site salva no seu navegador para lembrar informações
        entre uma visita e outra. Há também o <strong>armazenamento local</strong> (local storage),
        que funciona de forma parecida e guarda informações somente no seu dispositivo.
      </p>
    </section>

    <section id="o-que-usamos">
      <h2>2. O que este site usa</h2>
      <div className={s.note}>
        <p>
          O site da DevWeb <strong>não usa cookies de publicidade nem de rastreamento</strong>. Não
          usamos ferramentas que acompanham você em outros sites.
        </p>
      </div>
      <p>Usamos apenas o armazenamento local do navegador, para duas funções:</p>
      <table>
        <thead>
          <tr>
            <th>Nome</th>
            <th>Para que serve</th>
            <th>Duração</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Nome">
              <code>dw-theme</code>
            </td>
            <td data-label="Para que serve">Lembra se você escolheu o modo claro ou escuro.</td>
            <td data-label="Duração">Até você limpar os dados do site.</td>
          </tr>
          <tr>
            <td data-label="Nome">
              <code>dw-briefing-draft</code>
            </td>
            <td data-label="Para que serve">
              Guarda o rascunho do briefing para você não perder as respostas se fechar a página.
            </td>
            <td data-label="Duração">Apagado quando o briefing é enviado.</td>
          </tr>
        </tbody>
      </table>
      <p>
        Essas informações ficam <strong>só no seu dispositivo</strong> e não são enviadas para a
        DevWeb. Por serem necessárias para o funcionamento das funções que você usa, não pedimos
        consentimento para elas.
      </p>
    </section>

    <section id="terceiros">
      <h2>3. Serviços de terceiros</h2>
      <ul>
        <li>
          <strong>Google Fonts</strong>: as fontes do site são carregadas dos servidores do Google,
          que recebem dados técnicos da conexão, como o endereço IP.
        </li>
        <li>
          <strong>Hospedagem (Vercel)</strong>: registra dados técnicos de acesso para manter o site
          funcionando e seguro.
        </li>
        <li>
          <strong>WhatsApp e Instagram</strong>: ao clicar nesses botões, você sai do nosso site e
          passa a seguir as políticas de cookies da Meta.
        </li>
      </ul>
    </section>

    <section id="gerenciar">
      <h2>4. Como gerenciar ou apagar</h2>
      <p>
        Você pode apagar os dados salvos por este site a qualquer momento nas configurações do seu
        navegador, na opção de limpar dados de navegação ou dados de sites. Veja como fazer em
        cada navegador:
      </p>
      <ul>
        <li>
          <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">
            Google Chrome
          </a>
        </li>
        <li>
          <a
            href="https://support.mozilla.org/pt-BR/kb/limpe-cookies-e-dados-de-sites-no-firefox"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mozilla Firefox
          </a>
        </li>
        <li>
          <a href="https://support.apple.com/pt-br/105082" target="_blank" rel="noopener noreferrer">
            Safari (iPhone e iPad)
          </a>
        </li>
        <li>
          <a
            href="https://support.microsoft.com/pt-br/microsoft-edge/excluir-cookies-no-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
            target="_blank"
            rel="noopener noreferrer"
          >
            Microsoft Edge
          </a>
        </li>
      </ul>
      <p>Ao apagar, o site volta ao modo escuro e o rascunho do briefing é perdido.</p>
    </section>

    <section id="alteracoes">
      <h2>5. Alterações</h2>
      <p>
        Se um dia passarmos a usar ferramentas de estatística ou publicidade, esta política será
        atualizada e pediremos o seu consentimento antes de ativá-las.
      </p>
    </section>

    <section id="contato">
      <h2>6. Contato</h2>
      <p>
        Dúvidas sobre esta política? Escreva para <a href={`mailto:${SITE.email}`}>{SITE.email}</a>{' '}
        ou veja a <a href="/politica-de-privacidade">Política de Privacidade</a>.
      </p>
    </section>
  </InfoLayout>
);

export default CookiesPage;
