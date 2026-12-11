import React from 'react';
import InfoLayout, { infoStyles as s } from './InfoLayout';
import { routeByKey } from '../../routes';
import { SITE } from '../../seo/siteConfig';

export const POLICY_UPDATED = '11 de dezembro de 2026';

const TOC = [
  { id: 'quem-somos', label: 'Quem é o controlador' },
  { id: 'dados', label: 'Dados que coletamos' },
  { id: 'finalidades', label: 'Para que usamos' },
  { id: 'compartilhamento', label: 'Com quem compartilhamos' },
  { id: 'internacional', label: 'Transferência internacional' },
  { id: 'retencao', label: 'Por quanto tempo guardamos' },
  { id: 'direitos', label: 'Seus direitos' },
  { id: 'seguranca', label: 'Segurança' },
  { id: 'criancas', label: 'Crianças e adolescentes' },
  { id: 'alteracoes', label: 'Alterações nesta política' },
  { id: 'contato', label: 'Contato' },
];

export const PrivacyPage: React.FC = () => (
  <InfoLayout
    route={routeByKey('privacidade')}
    eyebrow="Privacidade e LGPD"
    title="Política de Privacidade"
    lead="Esta política explica, de forma simples, quais dados pessoais a DevWeb coleta, por que coleta, com quem compartilha e como você pode exercer os seus direitos previstos na Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
    updated={POLICY_UPDATED}
    toc={TOC}
  >
    <section id="quem-somos">
      <h2>1. Quem é o controlador dos dados</h2>
      <p>
        A <strong>DevWeb</strong>, agência de criação de sites com atuação em Patrocínio-MG, é a
        controladora dos dados pessoais tratados neste site ({SITE.url.replace('https://', '')}) e
        no atendimento aos clientes. Para qualquer assunto sobre privacidade, fale com a gente pelo
        e-mail <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </section>

    <section id="dados">
      <h2>2. Dados que coletamos</h2>
      <h3>Briefing do site</h3>
      <p>
        Ao preencher o briefing, você informa dados como <strong>nome, WhatsApp, e-mail</strong>,
        nome e informações da empresa e detalhes do projeto. Esses dados{' '}
        <strong>não ficam guardados em um servidor da DevWeb</strong>: o site monta uma mensagem
        com as suas respostas e abre o WhatsApp para você enviar. Só recebemos as informações se
        você enviar a mensagem.
      </p>
      <p>
        Enquanto você preenche, um rascunho fica salvo apenas no seu navegador, para você não perder
        as respostas se fechar a página. O rascunho é apagado quando o briefing é enviado. Saiba
        mais na <a href="/politica-de-cookies">Política de Cookies</a>.
      </p>
      <h3>Contato direto</h3>
      <p>
        Quando você fala com a gente pelo WhatsApp, e-mail ou Instagram, recebemos o seu nome, o
        número ou endereço de contato e o conteúdo das mensagens.
      </p>
      <h3>Clientes</h3>
      <p>
        Para prestar o serviço, podemos tratar dados de cadastro e cobrança (como nome, CPF ou
        CNPJ e dados de pagamento) e os conteúdos que você nos envia para o site, como textos,
        fotos, logotipo e informações do negócio. No DevWeb Conecta, as informações do seu negócio
        são publicadas na sua página porque é esse o objetivo do serviço.
      </p>
      <h3>Dados técnicos de navegação</h3>
      <p>
        Como em qualquer site, a empresa de hospedagem registra dados técnicos de acesso, como
        endereço IP, data e hora, navegador e páginas acessadas, para manter o site funcionando e
        seguro. Este site <strong>não usa ferramentas de publicidade nem de rastreamento</strong>{' '}
        de visitantes.
      </p>
    </section>

    <section id="finalidades">
      <h2>3. Para que usamos os dados e com qual base legal</h2>
      <table>
        <thead>
          <tr>
            <th>Finalidade</th>
            <th>Base legal (LGPD, art. 7º)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="Finalidade">Responder contatos, entender o projeto e enviar propostas</td>
            <td data-label="Base legal">Procedimentos preliminares a um contrato, a pedido do titular</td>
          </tr>
          <tr>
            <td data-label="Finalidade">Desenvolver, publicar e dar suporte aos projetos contratados</td>
            <td data-label="Base legal">Execução de contrato</td>
          </tr>
          <tr>
            <td data-label="Finalidade">Emitir cobranças e cumprir obrigações fiscais</td>
            <td data-label="Base legal">Cumprimento de obrigação legal e execução de contrato</td>
          </tr>
          <tr>
            <td data-label="Finalidade">Manter o site seguro e funcionando</td>
            <td data-label="Base legal">Legítimo interesse</td>
          </tr>
          <tr>
            <td data-label="Finalidade">Mostrar um projeto no nosso portfólio</td>
            <td data-label="Base legal">Consentimento do cliente</td>
          </tr>
        </tbody>
      </table>
      <p>Não vendemos nem alugamos dados pessoais, e não usamos seus dados para outras finalidades sem avisar.</p>
    </section>

    <section id="compartilhamento">
      <h2>4. Com quem compartilhamos</h2>
      <p>Os dados podem ser tratados por serviços que usamos para funcionar:</p>
      <ul>
        <li>
          <strong>WhatsApp (Meta)</strong>: onde recebemos o briefing e conversamos com você.
        </li>
        <li>
          <strong>Vercel</strong>: hospedagem do site e das páginas do DevWeb Conecta.
        </li>
        <li>
          <strong>Google</strong>: fornecimento das fontes do site (Google Fonts) e serviço de
          e-mail.
        </li>
        <li>
          <strong>Meios de pagamento</strong>: instituições usadas para receber pagamentos dos
          clientes.
        </li>
        <li>
          <strong>Autoridades</strong>: quando houver obrigação legal ou ordem judicial.
        </li>
      </ul>
      <p>Cada um desses serviços tem a sua própria política de privacidade.</p>
    </section>

    <section id="internacional">
      <h2>5. Transferência internacional</h2>
      <p>
        Alguns desses serviços, como hospedagem, e-mail e WhatsApp, podem armazenar ou processar
        dados fora do Brasil. Nesses casos, usamos fornecedores que adotam padrões de segurança e
        proteção de dados compatíveis com a LGPD (art. 33).
      </p>
    </section>

    <section id="retencao">
      <h2>6. Por quanto tempo guardamos</h2>
      <ul>
        <li>
          <strong>Contatos e propostas</strong> que não viraram projeto: pelo tempo necessário para o
          atendimento, e excluídos quando você pedir.
        </li>
        <li>
          <strong>Dados de clientes</strong>: durante o contrato e, depois dele, pelo prazo exigido por
          lei, como as obrigações fiscais.
        </li>
        <li>
          <strong>Rascunho do briefing</strong>: fica só no seu navegador e é apagado no envio ou
          quando você limpa os dados do site.
        </li>
      </ul>
    </section>

    <section id="direitos">
      <h2>7. Seus direitos</h2>
      <p>Pela LGPD (art. 18), você pode pedir a qualquer momento:</p>
      <ul>
        <li>confirmação de que tratamos seus dados e acesso a eles;</li>
        <li>correção de dados incompletos, incorretos ou desatualizados;</li>
        <li>anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
        <li>portabilidade dos dados para outro fornecedor;</li>
        <li>eliminação dos dados tratados com base no seu consentimento;</li>
        <li>informação sobre com quem compartilhamos seus dados;</li>
        <li>revogação do consentimento.</li>
      </ul>
      <p>
        Para exercer seus direitos, envie um e-mail para{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Podemos pedir informações para confirmar
        a sua identidade antes de atender o pedido. Você também pode reclamar à Autoridade Nacional
        de Proteção de Dados (ANPD), em{' '}
        <a href="https://www.gov.br/anpd" target="_blank" rel="noopener noreferrer">
          gov.br/anpd
        </a>
        .
      </p>
    </section>

    <section id="seguranca">
      <h2>8. Segurança</h2>
      <p>
        O site usa conexão segura (HTTPS) e limitamos o acesso aos dados às pessoas que precisam
        deles para atender você. Nenhum sistema é 100% imune a falhas, mas, se acontecer um
        incidente que possa trazer risco a você, vamos comunicar você e a ANPD, como prevê a lei.
      </p>
    </section>

    <section id="criancas">
      <h2>9. Crianças e adolescentes</h2>
      <p>
        Nossos serviços são destinados a empresas e profissionais. Não coletamos intencionalmente
        dados de menores de 18 anos.
      </p>
    </section>

    <section id="alteracoes">
      <h2>10. Alterações nesta política</h2>
      <p>
        Esta política pode ser atualizada quando mudarmos a forma de tratar dados ou quando a lei
        exigir. A data da última atualização fica sempre no topo desta página.
      </p>
    </section>

    <section id="contato">
      <h2>11. Contato</h2>
      <div className={s.note}>
        <p>
          <strong>DevWeb</strong> · Patrocínio-MG
          <br />
          E-mail: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          <br />
          WhatsApp: <a href={SITE.whatsapp}>(34) 99731-5975</a>
        </p>
      </div>
    </section>
  </InfoLayout>
);

export default PrivacyPage;
