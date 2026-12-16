import { docPage } from "./layout.mjs";
import { EMPRESA as E, VIGENCIA_TERMOS, ATUALIZACAO_PRIVACIDADE, PIXEL_ID } from "./site.mjs";

const mail = `<a href="mailto:${E.email}">${E.email}</a>`;

/* ---------------- Privacidade ---------------- */
const privToc = [
  ["quem", "1. Quem é o controlador"], ["dados", "2. Dados que coletamos"], ["local", "3. Localização"],
  ["terceiros", "4. Serviços de terceiros"], ["meta", "5. Publicidade e Meta"], ["compartilha", "6. Com quem compartilhamos"],
  ["retencao", "7. Retenção e exclusão"], ["seguranca", "8. Segurança"], ["direitos", "9. Seus direitos"],
  ["site", "10. Este site"], ["menores", "11. Menores de idade"], ["internacional", "12. Transferência internacional"],
  ["mudancas", "13. Mudanças"], ["contato", "14. Contato"],
];

const privacidade = () => docPage({
  title: "Política de privacidade — Sonnar",
  desc: "Como o app Sonnar e este site tratam dados pessoais: cadastro, localização, Firebase, Meta (ID de publicidade e ATT), retenção, exclusão e seus direitos na LGPD.",
  path: "/privacidade/",
  h1: "Política de privacidade",
  meta: `Atualizada em ${ATUALIZACAO_PRIVACIDADE}. Vale para o app Sonnar (iOS e Android) e para este site.`,
  intro: "Esta política explica, sem rodeios, quais dados o Sonnar trata, para quê, com quem aparecem e como você apaga tudo. Segue a Lei Geral de Proteção de Dados (Lei 13.709/2018).",
  toc: privToc,
  content: `
<h2 id="quem">1. Quem é o controlador</h2>
<p>O Sonnar é operado por <strong>${E.mei}</strong>, empresário individual, CNPJ ${E.cnpj}, com endereço em ${E.endereco}. Essa pessoa decide como os dados são tratados e é o controlador, nos termos da LGPD.</p>
<p>Contato para privacidade: ${mail}.</p>

<h2 id="dados">2. Dados que coletamos</h2>
<p>Só tratamos o que o app precisa para funcionar. Nada abaixo é vendido.</p>
<table><thead><tr><th>Dado</th><th>Quando</th><th>Para quê</th></tr></thead><tbody>
<tr><td>Nome, sobrenome e e-mail</td><td>No cadastro (obrigatório)</td><td>Identificar a conta e permitir o login</td></tr>
<tr><td>Senha</td><td>Cadastro e login por e-mail</td><td>Autenticação. Guardamos somente o hash (bcrypt), nunca a senha em texto</td></tr>
<tr><td>Nome, e-mail e foto da conta Google</td><td>Se você entrar com Google (só no Android)</td><td>Criar e identificar a conta</td></tr>
<tr><td>Identificador da conta e da sessão</td><td>Sempre que usa o app</td><td>Manter você conectado com segurança</td></tr>
<tr><td>Foto, título, descrição, categoria, contatos publicados e raio de atendimento</td><td>Se você cria perfil e anúncios de prestador</td><td>Mostrar seu perfil a quem procura</td></tr>
<tr><td>Endereço de trabalho e coordenadas</td><td>Obrigatório para prestadores</td><td>Permitir que você seja encontrado quando não está transmitindo. Não é exibido a outros usuários</td></tr>
<tr><td>Mensagens</td><td>Quando você conversa no app</td><td>Entregar a conversa entre cliente e prestador</td></tr>
<tr><td>Avaliações (nota de 1 a 5 e comentário)</td><td>Se você avalia alguém com quem conversou</td><td>Reputação pública do prestador</td></tr>
<tr><td>Denúncias e bloqueios</td><td>Se você denuncia ou bloqueia alguém</td><td>Moderação e segurança</td></tr>
<tr><td>Pontos e conquistas</td><td>Automático, conforme o uso</td><td>Progresso dentro do app</td></tr>
<tr><td>Preferências (tema, distância de busca, histórico de busca, aceite dos termos)</td><td>Ao usar o app</td><td>Conveniência. Ficam só no seu aparelho</td></tr>
<tr><td>Registros técnicos de acesso (como IP e horário)</td><td>Automático, no servidor</td><td>Operação, segurança e cumprimento de obrigações legais</td></tr>
</tbody></table>
<p>Bases legais: execução do serviço que você pediu (cadastro, perfil, conversa), consentimento (localização e ID de publicidade), legítimo interesse (segurança, prevenção a fraude e abuso, estabilidade do app) e cumprimento de obrigação legal.</p>

<h2 id="local">3. Localização</h2>
<ul>
<li><strong>Para buscar:</strong> o app envia a sua posição atual para listar prestadores por proximidade. Não a gravamos em nenhum registro ligado à sua conta.</li>
<li><strong>Para anunciar:</strong> se você é prestador e liga o anúncio, o app transmite sua posição precisa, inclusive com o app em segundo plano. Isso exige o seu consentimento, mostra aviso no aparelho enquanto está ativo e pode ser pausado a qualquer momento. Ao parar a transmissão, a posição é apagada do servidor.</li>
<li><strong>O que os outros veem:</strong> só uma posição aproximada, arredondada para uma grade de cerca de 100 metros. A posição aproximada reduz a precisão, mas não é anonimização.</li>
<li><strong>Android:</strong> usamos serviço em primeiro plano com notificação e a permissão de localização em segundo plano. <strong>iPhone:</strong> a permissão é “Durante o uso”; a barra azul aparece enquanto transmite e a transmissão para se o app for encerrado.</li>
<li>O endereço de trabalho vira coordenadas pelo serviço do próprio sistema do aparelho (Google no Android, Apple no iPhone).</li>
</ul>

<h2 id="terceiros">4. Serviços de terceiros</h2>
<p>O app usa estes serviços, que podem receber dados técnicos do seu aparelho:</p>
<ul>
<li><strong>Firebase Analytics (Google):</strong> estatísticas de uso do app, como abertura de telas e informações do aparelho, coletadas automaticamente pelo SDK.</li>
<li><strong>Firebase Crashlytics (Google):</strong> relatórios de falha, com versão do app e do sistema, modelo do aparelho e o que aconteceu antes do erro, para corrigirmos problemas.</li>
<li><strong>Firebase Remote Config (Google):</strong> liga ou desliga recursos do app à distância. Não usa dado pessoal seu.</li>
<li><strong>Login com Google (Android):</strong> compartilha nome, e-mail e foto com o Sonnar, com a sua autorização.</li>
<li><strong>SDK da Meta:</strong> mede instalações vindas de anúncios. Veja a próxima seção.</li>
</ul>

<h2 id="meta">5. Publicidade e Meta (ID de publicidade e ATT)</h2>
<p>O Sonnar anuncia no Facebook e no Instagram. Para saber se um anúncio levou a uma instalação, o app inclui o SDK da Meta (Facebook App Events).</p>
<ul>
<li><strong>O que o SDK envia à Meta:</strong> a ativação do app (que registra a instalação e a abertura), informações técnicas do aparelho e do app (sistema, versão, idioma), o <strong>ID de publicidade</strong> (IDFA no iPhone, ID de publicidade do Google no Android) e o evento “cadastro concluído”, com o método usado (e-mail ou Google).</li>
<li><strong>O que não enviamos:</strong> suas mensagens, sua localização, seu perfil, seu e-mail ou sua senha.</li>
<li><strong>Para quê:</strong> medir e atribuir instalações de campanhas e otimizar anúncios. A Meta trata esses dados conforme a própria política dela.</li>
<li><strong>iPhone (ATT):</strong> o app pede, na primeira abertura, a sua permissão para “rastrear” (App Tracking Transparency). Se você recusar, o app informa à Meta que o rastreio está desligado e o IDFA não é compartilhado. Nenhum recurso do app depende dessa escolha. Para mudar: Ajustes &gt; Privacidade e Segurança &gt; Rastreamento.</li>
<li><strong>Android:</strong> não há pedido na tela; vale a configuração do sistema. Para limitar ou apagar o ID de publicidade: Configurações &gt; Google &gt; Anúncios &gt; Excluir ID de publicidade.</li>
</ul>

<h2 id="compartilha">6. Com quem compartilhamos</h2>
<ul>
<li><strong>Outros usuários:</strong> o que você publica no perfil e nos anúncios (nome, foto, descrição, contatos que você escolheu mostrar, avaliações) e posição aproximada. Mensagens só chegam ao outro participante da conversa.</li>
<li><strong>Fornecedores de tecnologia:</strong> Google (Firebase e login) e Meta, como descrito nas seções 4 e 5, além da infraestrutura que hospeda o servidor do Sonnar.</li>
<li><strong>Autoridades:</strong> quando a lei ou uma ordem judicial exigir.</li>
</ul>
<p>Não vendemos seus dados e não os usamos para publicidade de terceiros.</p>

<h2 id="retencao">7. Retenção e exclusão</h2>
<ul>
<li><strong>Dentro do app:</strong> perfil &gt; “Excluir minha conta”. A exclusão é imediata e definitiva e apaga perfil, anúncios, conversas, avaliações, denúncias e bloqueios, pontos, última posição e credenciais. Detalhes em <a href="../excluir-conta/">Excluir conta</a>.</li>
<li><strong>Por e-mail:</strong> se perdeu o acesso ao app, peça em ${mail}. Respondemos em até 15 dias.</li>
<li><strong>O que pode ficar:</strong> registros de acesso mantidos pelo prazo exigido em lei (Marco Civil da Internet, art. 15), registros mínimos de segurança ligados a denúncias, e cópias de segurança por alguns dias até serem sobrescritas.</li>
<li><strong>Firebase e Meta:</strong> dados já enviados a eles seguem as regras de retenção de cada empresa. Você pode apagar o ID de publicidade no seu aparelho e pedir exclusão diretamente a elas.</li>
<li>Se você nunca excluir a conta, mantemos os dados enquanto ela existir.</li>
</ul>

<h2 id="seguranca">8. Segurança</h2>
<p>O app conversa com o servidor por conexão criptografada (HTTPS). Senhas são guardadas como hash. A sessão fica no armazenamento seguro do aparelho. Nenhum sistema é perfeito; se houver incidente com risco relevante, avisaremos você e a ANPD, como a lei determina.</p>

<h2 id="direitos">9. Seus direitos</h2>
<p>Pela LGPD (art. 18) você pode pedir confirmação de tratamento, acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento e revogação de consentimento. Escreva para ${mail} a partir do e-mail cadastrado. Você também pode reclamar à ANPD (gov.br/anpd).</p>
<p>Você revoga o consentimento de localização pelo próprio app e pelas configurações do aparelho.</p>

<h2 id="site">10. Este site</h2>
<p>${PIXEL_ID
  ? "Este site usa o Pixel da Meta para medir se anúncios levam à instalação do app, mas só depois que você aceita no aviso de cookies. Sem o seu aceite, nenhum script de terceiros é carregado. Você muda de ideia pelo link “Preferências de cookies” no rodapé."
  : "Este site não usa cookies de rastreio, não carrega scripts de terceiros e não tem formulários. As fontes são servidas pelo próprio site. A hospedagem pode registrar o endereço IP dos acessos por razões técnicas e de segurança."}
O botão “Baixar” leva às lojas oficiais (App Store e Google Play), que têm suas próprias políticas.</p>

<h2 id="menores">11. Menores de idade</h2>
<p>O Sonnar é para maiores de 18 anos. Menores só podem usar com permissão e supervisão do responsável legal. Se descobrirmos conta de menor sem essa supervisão, ela pode ser encerrada.</p>

<h2 id="internacional">12. Transferência internacional</h2>
<p>Google e Meta podem processar dados em servidores fora do Brasil. Isso acontece com base em mecanismos previstos nos arts. 33 a 36 da LGPD.</p>

<h2 id="mudancas">13. Mudanças</h2>
<p>Quando a política mudar de forma relevante, atualizamos a data no topo e, se for o caso, pedimos novo aceite no app.</p>

<h2 id="contato">14. Contato</h2>
<p>${E.mei}<br>CNPJ ${E.cnpj}<br>${E.endereco}<br>${mail}</p>
`,
});

/* ---------------- Termos ---------------- */
const termosToc = [
  ["aceite", "Aceitação"], ["oque", "O que o Sonnar é"], ["conta", "Sua conta"], ["regras", "Regras de convivência"],
  ["moderacao", "Denúncia, bloqueio e moderação"], ["local", "Localização"], ["conteudo", "Conteúdo que você publica"],
  ["suspensao", "Suspensão e encerramento"], ["limites", "Limites de responsabilidade"], ["alteracoes", "Alterações"], ["contato", "Contato"],
];
const termos = () => docPage({
  title: "Termos de uso — Sonnar",
  desc: "Regras de uso do app Sonnar: conta, convivência, denúncia e bloqueio, localização, conteúdo publicado e limites de responsabilidade.",
  path: "/termos/",
  h1: "Termos de uso",
  meta: `Em vigor desde ${VIGENCIA_TERMOS}, por prazo indeterminado. Valem para o app e para este site.`,
  intro: `Estes termos regem o uso do Sonnar, operado por ${E.nome}. Ao usar o app, você concorda com eles.`,
  toc: termosToc,
  content: `
<h2 id="aceite">Aceitação</h2>
<p>O aceite acontece dentro do app, na tela de consentimento mostrada antes do primeiro uso da conta. Sem ele não é possível usar o Sonnar com uma conta, e você pode recusar a qualquer momento; nesse caso a sessão é encerrada.</p>
<p>O Sonnar é para maiores de 18 anos. Menores só podem usar com permissão e supervisão do responsável legal.</p>

<h2 id="oque">O que o Sonnar é</h2>
<p>O Sonnar aproxima quem procura um serviço de quem o presta, com base em localização. É um ponto de encontro e nada além disso.</p>
<ul>
<li>Não intermedeia pagamentos, não cobra comissão e não é parte do negócio combinado. Preço, prazo, execução, garantia e qualquer disputa são de responsabilidade de quem contrata e de quem presta.</li>
<li>Não verificamos identidade, qualificação profissional, habilitação legal, antecedentes ou seguros de quem anuncia. Avalie com quem você está lidando e prefira encontros em locais adequados.</li>
</ul>

<h2 id="conta">Sua conta</h2>
<ul>
<li>Você responde pelas informações que cadastra e deve mantê-las verdadeiras e atualizadas.</li>
<li>Você responde por guardar a senha e por tudo o que acontece na sua conta. Avise-nos se suspeitar de uso indevido.</li>
<li>Uma pessoa, uma conta. Criar contas para burlar bloqueios, banimentos ou limites é proibido.</li>
<li>Você pode excluir a conta quando quiser, pelo app. Veja <a href="../excluir-conta/">Excluir conta</a>.</li>
</ul>

<h2 id="regras">Regras de convivência</h2>
<p><strong>Não há tolerância com conteúdo ofensivo nem com usuários abusivos.</strong> Quem descumprir tem o conteúdo removido e pode ter a conta suspensa ou encerrada, sem aviso prévio.</p>
<p>É proibido publicar, enviar ou divulgar no Sonnar:</p>
<ul>
<li>conteúdo sexual explícito, nudez ou qualquer material que envolva menores em contexto sexual;</li>
<li>assédio, ameaça, perseguição, intimidação ou exposição de terceiros;</li>
<li>discurso de ódio ou incitação à violência ou à discriminação por raça, cor, etnia, origem, religião, deficiência, idade, gênero, identidade de gênero ou orientação sexual;</li>
<li>violência gráfica, automutilação ou incentivo a elas;</li>
<li>fraude, golpe, pirâmide, propaganda enganosa ou falsa identidade;</li>
<li>venda ou divulgação de drogas ilícitas, armas, medicamentos controlados, animais silvestres, documentos falsos, produtos roubados ou qualquer serviço ilegal;</li>
<li>dados pessoais de terceiros sem autorização;</li>
<li>spam, envio em massa, automação não autorizada ou uso do app para outra finalidade;</li>
<li>conteúdo que viole direito autoral, marca ou outro direito de terceiro.</li>
</ul>
<p>Também é proibido burlar, sobrecarregar, sondar ou explorar falhas dos nossos sistemas, ou coletar dados de outros usuários de forma automatizada.</p>

<h2 id="moderacao">Denúncia, bloqueio e moderação</h2>
<ul>
<li><strong>Denunciar:</strong> no perfil público de qualquer usuário há a opção de denúncia, com motivo e campo para detalhar.</li>
<li><strong>Bloquear:</strong> também pelo perfil público. O bloqueio impede as interações entre vocês dois no app.</li>
</ul>
<p>Analisamos as denúncias em até 24 horas. Confirmado o descumprimento, o conteúdo é removido e a conta é suspensa ou encerrada conforme a gravidade e a reincidência. Também podemos agir sem denúncia. Se acha que uma remoção ou suspensão foi um engano, escreva para ${mail}.</p>

<h2 id="local">Localização</h2>
<p>A transmissão da sua localização só acontece com o seu consentimento e enquanto você mantiver anúncios ativos. Você pode pausá-la quando quiser e a posição é apagada do servidor quando você para. A posição mostrada a outros usuários é aproximada, numa grade de cerca de 100 metros. Detalhes na <a href="../privacidade/">Política de privacidade</a>.</p>

<h2 id="conteudo">Conteúdo que você publica</h2>
<p>O que você publica continua sendo seu. Ao publicar, você nos dá uma licença gratuita e não exclusiva para armazenar, exibir e distribuir o conteúdo dentro do app, só para fazê-lo funcionar. A licença termina quando você remove o conteúdo ou exclui a conta.</p>
<p>Você declara ter os direitos necessários sobre o que publica, inclusive sobre as imagens que envia.</p>

<h2 id="suspensao">Suspensão e encerramento</h2>
<p>Podemos suspender ou encerrar o acesso de quem descumprir estes termos, de quem representar risco a outros usuários, ou quando a lei exigir. Você encerra a relação a qualquer momento excluindo a conta no app.</p>

<h2 id="limites">Limites de responsabilidade</h2>
<p>O Sonnar é oferecido no estado em que se encontra. Não garantimos disponibilidade ininterrupta, ausência de erros nem a veracidade do que os usuários publicam.</p>
<p>Não respondemos pelo serviço contratado entre usuários, pela conduta de quem usa o app, nem por prejuízos de combinações feitas fora dele. Nada aqui afasta direitos garantidos pelo Código de Defesa do Consumidor e pela legislação brasileira.</p>

<h2 id="alteracoes">Alterações</h2>
<p>Os termos podem mudar. Quando a mudança for relevante, o app pede novo aceite antes de você continuar e a data de vigência é atualizada. Aplica-se a lei brasileira, com foro no domicílio do usuário.</p>

<h2 id="contato">Contato</h2>
<p>${E.mei} · CNPJ ${E.cnpj}<br>Dúvidas, denúncias e pedidos: ${mail}.</p>
`,
});

/* ---------------- Excluir conta ---------------- */
const excluir = () => docPage({
  title: "Excluir conta — Sonnar",
  desc: "Como excluir sua conta e seus dados do Sonnar: passo a passo no app e pedido por e-mail para quem não tem mais acesso. Exclusão imediata.",
  path: "/excluir-conta/",
  h1: "Excluir conta",
  meta: "App Sonnar (iOS e Android). Sem período de carência.",
  intro: "Você mesmo exclui a conta, dentro do app, e não precisa da nossa aprovação. É imediato e não dá para desfazer.",
  toc: [["app", "Excluir pelo app"], ["email", "Sem acesso ao app: pedir por e-mail"], ["apagado", "O que é apagado"], ["mantido", "O que pode ser mantido"], ["terceiros", "Dados em serviços de terceiros"]],
  content: `
<h2 id="app">Excluir pelo app</h2>
<ol class="steps-l">
<li>Abra o Sonnar e entre na sua conta.</li>
<li>Toque no seu avatar, no canto da tela, para abrir o perfil.</li>
<li>Escolha <strong>“Excluir minha conta”</strong>.</li>
<li>Leia o aviso e digite <strong>EXCLUIR</strong> para confirmar. Depois toque em <strong>Excluir</strong>.</li>
</ol>
<p>Pronto: a conta é apagada na hora e a sessão é encerrada. O mesmo e-mail pode ser usado depois para criar uma conta nova, do zero.</p>

<h2 id="email">Sem acesso ao app: pedir por e-mail</h2>
<p>Se perdeu o aparelho, esqueceu a senha ou desinstalou o app, peça a exclusão por e-mail:</p>
<ol>
<li>Escreva para ${mail}, a partir do <strong>e-mail cadastrado</strong> no Sonnar.</li>
<li>Use o assunto <strong>“Excluir minha conta Sonnar”</strong> e, se quiser, informe nome e e-mail da conta.</li>
<li>Respondemos para confirmar e concluímos a exclusão em até 15 dias, como a LGPD determina.</li>
</ol>
<div class="note">Se quiser apagar só alguns dados (por exemplo, a foto ou o endereço de trabalho) sem excluir a conta, também pode pedir pelo mesmo e-mail.</div>

<h2 id="apagado">O que é apagado</h2>
<ul>
<li>Seu perfil: nome, descrição, foto, contatos publicados, endereço de trabalho e região de atendimento.</li>
<li>Seus anúncios, ativos ou desativados.</li>
<li>Suas conversas e as mensagens que você enviou.</li>
<li>As avaliações que você deixou e as que recebeu.</li>
<li>Seus pontos e conquistas.</li>
<li>Sua última posição transmitida.</li>
<li>Denúncias e bloqueios feitos por você.</li>
<li>Suas credenciais de acesso, inclusive o vínculo com a conta Google, e a sessão salva no aparelho.</li>
</ul>

<h2 id="mantido">O que pode ser mantido</h2>
<ul>
<li>Denúncias de outros usuários contra a sua conta e registros mínimos de segurança, quando houver obrigação legal ou necessidade de apurar abuso, pelo menor prazo possível e sem ligação com um perfil que deixou de existir.</li>
<li>Registros de acesso exigidos por lei (Marco Civil da Internet).</li>
<li>Cópias de segurança do banco de dados, por alguns dias, até serem sobrescritas no ciclo normal.</li>
</ul>
<p>Nada disso é usado para publicidade.</p>

<h2 id="terceiros">Dados em serviços de terceiros</h2>
<p>Estatísticas e relatórios de falha já enviados ao Firebase (Google) e eventos de instalação enviados à Meta ficam sob as regras de retenção dessas empresas. Para limitar a Meta, apague ou redefina o ID de publicidade do aparelho (iPhone: Ajustes &gt; Privacidade e Segurança &gt; Rastreamento; Android: Configurações &gt; Google &gt; Anúncios). Mais em <a href="../privacidade/#meta">Política de privacidade</a>.</p>
<p>Dúvidas: ${mail}.</p>
`,
});

export { privacidade, termos, excluir };
