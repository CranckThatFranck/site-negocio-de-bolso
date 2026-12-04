// Conteúdo estático das páginas legais (HTML puro, sem JS) — consumido por generate-static-routes.mjs
const CSS = `
  :root{color-scheme:dark}
  *{box-sizing:border-box}
  body{margin:0;background:#09090B;color:#D4D4D8;font:16px/1.65 Inter,system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif}
  .wrap{max-width:820px;margin:0 auto;padding:48px 20px 72px}
  header.site{border-bottom:1px solid rgba(255,255,255,.08);padding-bottom:16px;margin-bottom:32px;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
  header.site a.brand{color:#fff;font-weight:700;text-decoration:none;letter-spacing:-.01em}
  nav a{color:#A1A1AA;text-decoration:none;margin-left:16px;font-size:14px}
  nav a:hover{color:#fff}
  h1{color:#fff;font-size:32px;line-height:1.2;margin:0 0 8px;letter-spacing:-.02em}
  h2{color:#fff;font-size:20px;margin:36px 0 10px}
  p,li{color:#C7C7CE}
  .meta{color:#8A8A94;font-size:13px;margin-bottom:28px}
  ul{padding-left:22px} li{margin-bottom:6px}
  a{color:#34D399}
  table{width:100%;border-collapse:collapse;margin:12px 0;font-size:14px}
  th,td{text-align:left;padding:8px 10px;border-bottom:1px solid rgba(255,255,255,.08);vertical-align:top}
  th{color:#fff;font-weight:600}
  footer{margin-top:48px;padding-top:20px;border-top:1px solid rgba(255,255,255,.08);color:#8A8A94;font-size:13px}
  .note{background:rgba(52,211,153,.08);border:1px solid rgba(52,211,153,.25);border-radius:10px;padding:12px 14px;margin:18px 0}
`;

const shell = (title, desc, canonical, body) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title} | Negócio de Bolso</title>
<meta name="description" content="${desc}" />
<meta name="robots" content="index, follow" />
<link rel="canonical" href="${canonical}" />
<meta property="og:title" content="${title} | Negócio de Bolso" />
<meta property="og:description" content="${desc}" />
<meta property="og:type" content="website" />
<meta property="og:url" content="${canonical}" />
<style>${CSS}</style>
</head>
<body>
<div class="wrap">
  <header class="site">
    <a class="brand" href="/">Negócio de Bolso</a>
    <nav>
      <a href="/privacidade">Privacidade</a>
      <a href="/termos">Termos de Uso</a>
      <a href="/ajuda">Ajuda</a>
    </nav>
  </header>
  <main>
${body}
  </main>
  <footer>
    <p>Gaia Works · CNPJ 50.643.283/0001-68 · Palhoça/SC, Brasil</p>
    <p>Contato: <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a> · DPO: <a href="mailto:francisco@negociodebolso.com">francisco@negociodebolso.com</a></p>
  </footer>
</div>
</body>
</html>
`;

export const PRIVACY_BODY = `<h1>Política de Privacidade</h1>
<p class="meta">Última atualização: 4 de dezembro de 2026 · Aplicativo Negócio de Bolso (Android) e Painel Web</p>

<div class="note"><strong>Plataforma profissional (18+).</strong> O Negócio de Bolso é destinado a maiores de 18 anos que exercem atividade comercial ou profissional. Não coletamos intencionalmente dados de menores de idade.</div>

<p>Esta política explica como a <strong>Gaia Works</strong> trata dados pessoais no aplicativo <strong>Negócio de Bolso</strong> (Android e Painel Web), em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).</p>

<h2>1. Quem é o controlador</h2>
<p><strong>50.643.283 JOAO FRANCISCO DE OLIVEIRA NETO (Gaia Works)</strong>, CNPJ 50.643.283/0001-68, com sede em Rua Arcanjo Cândido da Silva, 702 — Praia de Fora, Palhoça/SC, CEP 88138-300, Brasil. Contato: <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>. Encarregado de dados (DPO): Francisco Oliveira — <a href="mailto:francisco@negociodebolso.com">francisco@negociodebolso.com</a>.</p>

<h2>2. Quais dados tratamos</h2>
<table>
  <tr><th>Categoria</th><th>Dados</th><th>Origem</th></tr>
  <tr><td>Conta</td><td>Nome, e-mail, senha (armazenada com hash), telefone e foto de perfil opcional</td><td>Você, no cadastro</td></tr>
  <tr><td>Negócio</td><td>Nome fantasia, CNPJ/CPF, endereço e segmento de atuação</td><td>Você</td></tr>
  <tr><td>Operação</td><td>Produtos, estoque, vendas, fiados, clientes, serviços, agenda, valores e formas de pagamento</td><td>Uso do aplicativo</td></tr>
  <tr><td>Técnicos</td><td>Modelo do aparelho, versões do app e do sistema, identificador de instalação, logs de erro, endereço IP e data/hora de acesso</td><td>Coleta automática</td></tr>
  <tr><td>Suporte</td><td>Mensagens trocadas com o atendimento</td><td>Você</td></tr>
</table>
<p><strong>Dados dos seus clientes:</strong> ao cadastrar clientes (nome, telefone, histórico de compras e fiados), <strong>você é o controlador</strong> desses dados e a Gaia Works atua como operadora, tratando-os exclusivamente para prestar o serviço contratado.</p>

<h2>3. Para que usamos os dados</h2>
<ul>
  <li>Criar e manter sua conta, autenticar acessos e sincronizar dados entre celular e Painel Web;</li>
  <li>Executar as funções do produto: frente de caixa, estoque, fiados, cobrança, relatórios e os recursos do copiloto de IA “Gê”;</li>
  <li>Enviar comunicações operacionais (recuperação de senha, avisos de segurança, cobrança e mudanças relevantes);</li>
  <li>Prestar suporte e diagnosticar falhas;</li>
  <li>Cumprir obrigações legais, fiscais e regulatórias;</li>
  <li>Melhorar o produto com métricas agregadas e anonimizadas de uso.</li>
</ul>

<h2>4. Bases legais</h2>
<p>Execução de contrato (art. 7º, V), cumprimento de obrigação legal (art. 7º, II), legítimo interesse para segurança e melhoria do serviço (art. 7º, IX) e consentimento (art. 7º, I) quando aplicável, revogável a qualquer momento.</p>

<h2>5. Com quem compartilhamos</h2>
<p>Não vendemos dados pessoais. Compartilhamos apenas com operadores necessários à prestação do serviço: provedores de infraestrutura em nuvem e banco de dados, envio de e-mail transacional, processamento de pagamentos (quando você assina o plano Premium) e provedores de modelos de IA para os recursos do Gê, sempre com o conteúdo mínimo necessário à tarefa. Também podemos atender autoridades públicas quando houver requisição legal.</p>
<p>Transferências internacionais, quando ocorrem, seguem cláusulas contratuais e salvaguardas compatíveis com a LGPD.</p>

<h2>6. Por quanto tempo guardamos</h2>
<ul>
  <li>Dados da conta e do negócio: enquanto a conta estiver ativa;</li>
  <li>Após o encerramento: eliminação em até 90 dias, ressalvadas obrigações legais de guarda (como documentos fiscais);</li>
  <li>Registros técnicos de acesso: até 6 meses, conforme o art. 15 do Marco Civil da Internet.</li>
</ul>

<h2>7. Seus direitos</h2>
<p>Você pode solicitar, a qualquer momento: confirmação de tratamento e acesso aos dados; correção de dados incompletos ou desatualizados; anonimização, bloqueio ou eliminação de dados desnecessários; portabilidade; informação sobre compartilhamentos; e revogação do consentimento. Escreva para <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a> — respondemos em até 15 dias.</p>

<h2>8. Segurança</h2>
<p>Adotamos criptografia em trânsito (TLS), senhas com hash, controle de acesso por perfil, registro de auditoria e backups periódicos. Nenhum sistema é imune a incidentes; caso ocorra um incidente relevante, comunicaremos os titulares e a ANPD conforme a lei.</p>

<h2>9. Cookies e armazenamento local</h2>
<p>No Painel Web usamos apenas cookies e armazenamento local estritamente necessários para manter a sessão e as preferências de tema. Não utilizamos cookies de publicidade de terceiros.</p>

<h2>10. Inteligência artificial (Gê)</h2>
<p>Os recursos do Gê processam dados do seu próprio negócio (vendas, margens e fluxo de caixa) para gerar análises e sugestões. As respostas podem conter erros e devem ser revisadas por você antes de qualquer decisão com efeitos financeiros, fiscais ou jurídicos. Não usamos seus dados para treinar modelos de terceiros.</p>

<h2>11. Alterações desta política</h2>
<p>Podemos atualizar esta política para refletir mudanças no produto ou na legislação. A data de última atualização no topo indica a versão vigente; mudanças relevantes serão comunicadas por e-mail ou dentro do aplicativo.</p>

<h2>12. Contato e reclamações</h2>
<p>Dúvidas ou solicitações: <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD) — <a href="https://www.gov.br/anpd" rel="noopener">www.gov.br/anpd</a>.</p>
`;
export const TERMS_BODY = `<h1>Termos de Uso</h1>
<p class="meta">Última atualização: 4 de dezembro de 2026 · Aplicativo Negócio de Bolso (Android) e Painel Web</p>

<div class="note"><strong>Plataforma profissional (18+).</strong> O uso é restrito a maiores de 18 anos, MEIs, autônomos e empresas regularmente constituídas.</div>

<p>Estes Termos regem o uso do aplicativo <strong>Negócio de Bolso</strong> e do Painel Web, oferecidos pela <strong>Gaia Works</strong> (CNPJ 50.643.283/0001-68). Ao criar uma conta ou usar o serviço, você concorda com estes Termos e com a <a href="/privacidade">Política de Privacidade</a>.</p>

<h2>1. Elegibilidade</h2>
<p>Pessoas físicas maiores de 18 anos, MEIs, autônomos e empresas regularmente constituídas. Ao se cadastrar, você declara que os dados informados são verdadeiros e que possui poderes para representar o negócio.</p>

<h2>2. O que o serviço faz</h2>
<p>O Negócio de Bolso é um sistema de gestão para pequenos negócios: frente de caixa (PDV) offline-first, controle de estoque, cadastro de clientes, controle de fiados, cobrança por WhatsApp, PIX Copia e Cola, agenda e fichas de serviço, relatórios e recursos de inteligência artificial (“Gê”). Funciona no Android e no Painel Web, com sincronização entre dispositivos quando há conexão.</p>

<h2>3. Conta e segurança</h2>
<p>Você é responsável por manter a confidencialidade da senha e por todas as atividades realizadas na sua conta. Comunique imediatamente qualquer uso não autorizado para <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>.</p>

<h2>4. Planos e pagamentos</h2>
<table>
  <tr><th>Plano</th><th>Valor</th><th>O que inclui</th></tr>
  <tr><td>Gratuito</td><td>R$ 0</td><td>Até 100 produtos e 100 clientes, com uso offline no Android</td></tr>
  <tr><td>Premium mensal</td><td>R$ 20,90/mês</td><td>Cadastros ilimitados, Painel Web, nuvem, multiusuário e o Gê completo</td></tr>
  <tr><td>Premium anual</td><td>R$ 199,90/ano</td><td>Os mesmos recursos, com desconto no pagamento anual</td></tr>
</table>
<p>Planos pagos são cobrados de forma recorrente pelo meio de pagamento escolhido. O cancelamento pode ser feito a qualquer momento e passa a valer no fim do período já pago; não há reembolso proporcional por período não utilizado, salvo quando exigido pelo Código de Defesa do Consumidor. Reajustes serão comunicados com antecedência mínima de 30 dias.</p>

<h2>5. Uso aceitável</h2>
<p>Você concorda em não: usar o serviço para atividades ilegais, fraudulentas ou que violem direitos de terceiros; tentar acessar áreas restritas, contas de outros usuários ou a infraestrutura; realizar engenharia reversa, cópia ou revenda não autorizada do software; sobrecarregar o serviço com automações abusivas ou conteúdo malicioso. O descumprimento pode levar à suspensão ou ao encerramento da conta, sem prejuízo das medidas legais cabíveis.</p>

<h2>6. Seus dados e conteúdo</h2>
<p>Todo o conteúdo que você cadastra (produtos, clientes, vendas, mensagens) pertence a você. Concedemos a nós apenas a licença necessária para armazenar, processar e sincronizar esses dados com a finalidade de operar o serviço. Em relação aos dados pessoais dos seus clientes, <strong>você é o controlador</strong> e deve tratá-los conforme a LGPD; a Gaia Works atua como operadora.</p>

<h2>7. Propriedade intelectual</h2>
<p>O software, a marca, o design e os textos da Gaia Works são protegidos por direitos autorais e de propriedade industrial. Nenhuma disposição destes Termos transfere esses direitos a você.</p>

<h2>8. Disponibilidade e suporte</h2>
<p>Trabalhamos para manter o serviço disponível de forma contínua, mas podem ocorrer manutenções programadas ou emergenciais. O suporte é prestado por e-mail em <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>, em dias úteis.</p>

<h2>9. Limitação de responsabilidade</h2>
<p>Na máxima extensão permitida pela lei, a Gaia Works não responde por lucros cessantes, perda de oportunidade ou danos indiretos decorrentes do uso ou da indisponibilidade do serviço. Nada aqui exclui responsabilidades que não possam ser limitadas pelo Código de Defesa do Consumidor. Respostas geradas por inteligência artificial podem conter erros e devem ser revisadas por você antes de qualquer uso com efeitos jurídicos, financeiros ou comerciais.</p>

<h2>10. Suspensão e encerramento</h2>
<p>Podemos suspender ou encerrar o acesso em caso de violação destes Termos, exigência legal ou risco à segurança de usuários e do serviço, com aviso prévio quando razoável.</p>

<h2>11. Alterações</h2>
<p>Podemos atualizar estes Termos para refletir mudanças no serviço ou na legislação, indicando a data de vigência no topo. Mudanças relevantes serão comunicadas com antecedência razoável; o uso continuado após a atualização implica concordância.</p>

<h2>12. Legislação e foro</h2>
<p>Estes Termos são regidos pelas leis brasileiras. Fica eleito o foro da comarca de Palhoça/SC, ressalvado o direito do consumidor de demandar no seu domicílio.</p>

<h2>13. Contato</h2>
<p>Dúvidas, reclamações ou solicitações: <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>.</p>
`;

export function privacyHtml(origin) {
  return shell(
    'Política de Privacidade',
    'Política de Privacidade do Negócio de Bolso (Gaia Works): dados coletados, finalidades, bases legais, compartilhamento, retenção e direitos do titular (LGPD).',
    origin + '/privacidade',
    PRIVACY_BODY
  );
}

export function termsHtml(origin) {
  return shell(
    'Termos de Uso',
    'Termos de Uso do Negócio de Bolso (Gaia Works): elegibilidade 18+, planos e pagamentos, cancelamento, uso aceitável, propriedade intelectual e responsabilidades.',
    origin + '/termos',
    TERMS_BODY
  );
}

export const HELP_BODY = `<h1>Central de Ajuda</h1>
<p class="meta">Guia rápido do Negócio de Bolso · atualizado em 4 de dezembro de 2026</p>

<div class="note"><strong>Precisa de ajuda agora?</strong> Escreva para <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a> — respondemos em dias úteis, normalmente em até 1 dia.</div>

<h2>1. Primeiros passos</h2>
<ul>
  <li><strong>Instalar:</strong> baixe o app na Google Play e entre com e-mail e senha. O primeiro acesso cria o seu negócio.</li>
  <li><strong>Cadastrar o negócio:</strong> informe nome, CNPJ ou CPF e segmento. Isso aparece nos recibos enviados ao cliente.</li>
  <li><strong>Cadastrar produtos:</strong> nome, preço de custo, preço de venda e estoque inicial. O app já calcula a margem.</li>
  <li><strong>Primeira venda:</strong> toque em “Nova venda”, escolha os itens e finalize. O recibo pode ser enviado por WhatsApp ou PDF.</li>
</ul>

<h2>2. Funciona sem internet?</h2>
<p>Sim. O Negócio de Bolso é <strong>offline-first</strong>: vendas, clientes, estoque e fiados funcionam no aparelho mesmo sem sinal. Quando a conexão volta, os dados sincronizam automaticamente com o Painel Web.</p>

<h2>3. Sincronização entre celular e computador</h2>
<ul>
  <li>Use o mesmo login no app Android e em <a href="https://app.negociodebolso.com">app.negociodebolso.com</a>.</li>
  <li>Se algo não aparecer, verifique a conexão e abra a tela de status de dispositivos para forçar a sincronização.</li>
  <li>Conflitos são resolvidos pela data da última alteração; evite editar o mesmo registro em dois aparelhos ao mesmo tempo.</li>
</ul>

<h2>4. Cobrança de fiado no WhatsApp</h2>
<p>Na tela de Fiado você encontra a fila de cobrança: o app monta a mensagem com o valor e o vencimento e abre o WhatsApp para envio. Dá para personalizar o texto e usar templates prontos.</p>

<h2>5. PIX Copia e Cola</h2>
<p>Dentro da venda, gere o código PIX com o valor exato e copie para o cliente. A confirmação é manual: marque como recebido assim que o comprovante aparecer no seu banco.</p>

<h2>6. O Gê (copiloto de IA)</h2>
<p>O Gê analisa seus próprios números: margem real por produto, riscos de caixa e projeções. Ele responde no chat do app e no Painel Web. As respostas podem conter erros — confira antes de decidir algo financeiro.</p>

<h2>7. Backup e restauração</h2>
<ul>
  <li>No plano Premium os dados ficam na nuvem e podem ser restaurados ao trocar de aparelho.</li>
  <li>No plano Gratuito, o backup local é feito no próprio aparelho; ao trocar de celular, faça uma sincronização com o Painel Web antes.</li>
</ul>

<h2>8. Plano Gratuito e Premium</h2>
<table>
  <tr><th>Plano</th><th>Valor</th><th>Limites e recursos</th></tr>
  <tr><td>Gratuito</td><td>R$ 0</td><td>Até 100 produtos e 100 clientes, uso offline no Android</td></tr>
  <tr><td>Premium</td><td>R$ 20,90/mês ou R$ 199,90/ano</td><td>Cadastros ilimitados, Painel Web, nuvem, multiusuário e o Gê completo</td></tr>
</table>
<p>Para mudar de plano, abra o app → Configurações → Plano. O cancelamento pode ser feito a qualquer momento e vale no fim do período já pago.</p>

<h2>9. Problemas comuns</h2>
<ul>
  <li><strong>App não abre ou fecha sozinho:</strong> atualize para a última versão na Play Store e reinicie o aparelho.</li>
  <li><strong>Vendas não sincronizam:</strong> confirme internet no celular e no computador e verifique se o login é o mesmo.</li>
  <li><strong>Esqueci a senha:</strong> use “Esqueci minha senha” na tela de login; o link chega por e-mail.</li>
  <li><strong>Recibo não sai:</strong> verifique se o WhatsApp está instalado e se o app tem permissão para abrir outros aplicativos.</li>
</ul>

<h2>10. Fale com a gente</h2>
<p>Suporte por e-mail: <a href="mailto:contato@negociodebolso.com">contato@negociodebolso.com</a>. Ao relatar um problema, envie o modelo do aparelho, a versão do app (Configurações → Sobre) e uma captura de tela, se possível.</p>

<h2>11. Documentos legais</h2>
<p><a href="/privacidade">Política de Privacidade</a> · <a href="/termos">Termos de Uso</a></p>`;

export function helpHtml(origin) {
  return shell(
    'Central de Ajuda',
    'Central de Ajuda do Negócio de Bolso: primeiros passos, uso offline, sincronização entre celular e Painel Web, fiado no WhatsApp, PIX, backup e contato do suporte.',
    origin + '/ajuda',
    HELP_BODY
  );
}
