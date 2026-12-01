import { EMPRESA } from '../config.js';
import Logo from './Logo.jsx';

// Termos de uso e Política de privacidade numa só página (/termos). Texto genérico: revisar com o jurídico.
const ATUALIZADO = '1º de dezembro de 2026';
const CONTATO = 'privacidade@koryum.com.br';

export default function Termos() {
  const empresa = EMPRESA.razaoSocial
    ? `${EMPRESA.razaoSocial}${EMPRESA.cnpj ? `, CNPJ ${EMPRESA.cnpj}` : ''}`
    : 'a empresa responsável pelo Koryum';
  return (
    <main className="termos">
      <header className="termos__topo">
        <a href="/" aria-label="Koryum, voltar para o site"><Logo height={28} /></a>
      </header>
      <article className="termos__texto">
        <h1>Termos de uso e Política de privacidade</h1>
        <p className="termos__data">Última atualização: {ATUALIZADO}</p>
        <nav className="termos__indice">
          <a href="#termos">Termos de uso</a> · <a href="#privacidade">Política de privacidade</a>
        </nav>

        <h2 id="termos">Termos de uso</h2>
        <h3>1. Aceite</h3>
        <p>Ao acessar este site ou usar o Koryum, oferecido por {empresa}, você concorda com estes termos. Se não concordar, não use o site nem a plataforma.</p>
        <h3>2. O serviço</h3>
        <p>O Koryum é um software de gestão para clínicas, com agenda, prontuário, financeiro, estoque e recursos de inteligência artificial. Funcionalidades, planos e preços podem mudar; mudanças relevantes serão comunicadas aos clientes.</p>
        <h3>3. Conta e acesso</h3>
        <p>O cliente é responsável pelas informações de cadastro, pela guarda das senhas e por tudo o que for feito com os acessos da sua equipe. Avise-nos imediatamente se suspeitar de uso indevido.</p>
        <h3>4. Uso permitido</h3>
        <p>É proibido usar o Koryum para fins ilegais, tentar acessar áreas ou dados sem autorização, copiar, revender ou fazer engenharia reversa da plataforma, ou prejudicar seu funcionamento.</p>
        <h3>5. Dados de pacientes</h3>
        <p>A clínica é a controladora dos dados dos seus pacientes e responde pela base legal para tratá-los, inclusive dados de saúde. O Koryum atua como operador: trata esses dados apenas para prestar o serviço, conforme as instruções da clínica e a LGPD.</p>
        <h3>6. Planos, teste e pagamento</h3>
        <p>As condições comerciais (valores, período de teste, forma de pagamento, cancelamento) são as da proposta ou do plano contratado. A falta de pagamento pode levar à suspensão do acesso.</p>
        <h3>7. Disponibilidade e responsabilidade</h3>
        <p>Trabalhamos para manter a plataforma disponível e segura, mas podem ocorrer interrupções para manutenção ou por fatores fora do nosso controle. O Koryum não substitui o julgamento clínico do profissional, e não nos responsabilizamos por decisões tomadas com base nas informações da plataforma, inclusive as sugeridas por inteligência artificial.</p>
        <h3>8. Propriedade intelectual</h3>
        <p>A marca, o software, o site e seus conteúdos pertencem a {empresa}. Os dados inseridos pela clínica continuam sendo da clínica.</p>
        <h3>9. Encerramento</h3>
        <p>O cliente pode cancelar conforme o plano contratado. Após o encerramento, os dados podem ser exportados pelo prazo combinado e depois são excluídos, salvo obrigação legal de guarda.</p>
        <h3>10. Alterações e foro</h3>
        <p>Estes termos podem ser atualizados, e a data acima indica a versão vigente. Eles seguem a lei brasileira, e fica eleito o foro da sede de {empresa}.</p>

        <h2 id="privacidade">Política de privacidade</h2>
        <h3>1. Quem somos</h3>
        <p>{empresa[0].toUpperCase() + empresa.slice(1)} é a controladora dos dados pessoais coletados neste site e no relacionamento comercial com clientes do Koryum, nos termos da Lei nº 13.709/2018 (LGPD).</p>
        <h3>2. Dados que coletamos</h3>
        <ul>
          <li><strong>Formulário de contato:</strong> nome, e-mail, WhatsApp, perfil do Instagram, segmento da clínica, número de profissionais e plano de interesse.</li>
          <li><strong>Navegação:</strong> endereço IP, dispositivo, navegador, páginas visitadas e origem do acesso (por exemplo, parâmetros de campanha), por meio de cookies e ferramentas de análise.</li>
          <li><strong>Clientes:</strong> dados de cadastro e de faturamento, e os dados inseridos na plataforma pela clínica, tratados como operador (veja o item 5 dos Termos).</li>
        </ul>
        <h3>3. Para que usamos</h3>
        <ul>
          <li>Responder ao seu contato e apresentar o Koryum (base legal: procedimentos preliminares a contrato e legítimo interesse);</li>
          <li>Prestar o serviço contratado, dar suporte e cobrar (execução de contrato);</li>
          <li>Medir e melhorar o site e as campanhas (legítimo interesse e, quando exigido, consentimento);</li>
          <li>Cumprir obrigações legais e regulatórias.</li>
        </ul>
        <h3>4. Compartilhamento</h3>
        <p>Não vendemos dados pessoais. Compartilhamos apenas com fornecedores necessários à operação (hospedagem, CRM, comunicação, análise e meios de pagamento), sob contrato e com proteção adequada, ou com autoridades quando a lei exigir.</p>
        <h3>5. Cookies</h3>
        <p>Usamos cookies essenciais para o site funcionar e, quando houver, cookies de análise e marketing. Você pode bloqueá-los nas configurações do navegador, o que pode afetar algumas funções.</p>
        <h3>6. Por quanto tempo guardamos</h3>
        <p>Guardamos os dados pelo tempo necessário às finalidades acima ou pelo prazo exigido em lei. Contatos que não viraram clientes são excluídos ou anonimizados quando deixam de ser necessários.</p>
        <h3>7. Segurança</h3>
        <p>Adotamos medidas técnicas e administrativas para proteger os dados, como criptografia em trânsito, controle de acesso e registros de atividade. Nenhum sistema é totalmente imune, e incidentes relevantes serão comunicados conforme a LGPD.</p>
        <h3>8. Seus direitos</h3>
        <p>Você pode pedir confirmação de tratamento, acesso, correção, anonimização, portabilidade, eliminação, informação sobre compartilhamento e revogação do consentimento, além de se opor a tratamentos. Para isso, ou para falar com o encarregado de dados (DPO), escreva para <a href={`mailto:${CONTATO}`}>{CONTATO}</a>. Você também pode recorrer à ANPD.</p>
        <h3>9. Alterações</h3>
        <p>Esta política pode ser atualizada, e a data no topo indica a versão vigente.</p>

        <p className="termos__voltar"><a href="/">← Voltar para o site</a></p>
      </article>
    </main>
  );
}
