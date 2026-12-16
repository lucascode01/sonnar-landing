import { page, storeButtons, qrSvg } from "./layout.mjs";
import { SITE_URL, IOS_URL, ANDROID_URL } from "./site.mjs";

const PERIOD = 6; // segundos por volta do radar
// ângulo (graus, no sentido horário a partir do topo), raio (0–1), rótulo, distância
const PINGS = [
  [38, 0.3, "Eletricista", "300 m"],
  [128, 0.52, "Diarista", "700 m"],
  [212, 0.74, "Encanador", "1,2 km"],
  [262, 0.34, "Marceneiro", "450 m"],
  [318, 0.86, "Pintor", "1,8 km"],
];
const dots = PINGS.map(([a, r, name, dist]) => {
  const x = 50 + r * 47 * Math.sin((a * Math.PI) / 180);
  const y = 50 - r * 47 * Math.cos((a * Math.PI) / 180);
  const d = ((a / 360) * PERIOD).toFixed(2);
  return `<div class="dot${a > 180 ? " l" : ""}${name === "Pintor" ? " fl" : ""}" style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;--d:${d}s"><i></i><b>${name}<small>${dist}</small></b></div>`;
}).join("");

const ringsSvg = `<svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
  <circle cx="200" cy="200" r="190" fill="none" stroke="#5b615d" stroke-width="3"/>
  <circle cx="200" cy="200" r="128" fill="none" stroke="#2c322e" stroke-width="30"/>
  <circle cx="200" cy="200" r="128" fill="none" stroke="#5b615d" stroke-width="2" stroke-dasharray="2 7"/>
  <circle cx="200" cy="200" r="62" fill="none" stroke="#5b615d" stroke-width="5"/>
  <path d="M200 10V390M10 200H390" stroke="rgba(232,240,234,.08)" stroke-width="1"/>
</svg>`;

const miniMap = `<svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="190" fill="none" stroke="#5b615d" stroke-width="6"/><circle cx="200" cy="200" r="128" fill="none" stroke="#2c322e" stroke-width="30"/><circle cx="200" cy="200" r="62" fill="none" stroke="#5b615d" stroke-width="8"/><path d="M200 200 L200 12 A188 188 0 0 1 350 90 Z" fill="rgba(0,255,20,.3)"/><g fill="#00ff14"><circle cx="262" cy="118" r="11"/><circle cx="118" cy="262" r="11"/><circle cx="296" cy="272" r="11"/></g><circle cx="200" cy="200" r="12" fill="#e8f0ea"/></svg>`;

const faqs = [
  ["O Sonnar é gratuito?", "Baixar o app é gratuito. O Sonnar não intermedeia pagamento nem cobra comissão sobre o serviço: preço e forma de pagar são combinados diretamente entre você e o prestador."],
  ["Como o Sonnar acha prestadores perto de mim?", "Você abre o radar e o app usa a sua posição atual para listar quem está disponível, do mais perto para o mais longe. Prestadores que não estão transmitindo no momento podem aparecer pelo endereço de trabalho que informaram."],
  ["Preciso deixar a localização ligada o tempo todo?", "Para buscar, basta permitir a localização enquanto usa o app. Quem presta serviço só transmite a posição se aceitar o consentimento e ligar o anúncio, e pode pausar quando quiser. No iPhone, a transmissão para se você fechar o app pelo multitarefa."],
  ["Outras pessoas veem minha posição exata?", "Não. A posição mostrada a outros usuários é aproximada, arredondada para uma grade de cerca de 100 metros. O endereço de trabalho do prestador também não é exibido."],
  ["Como faço para entrar?", "Com e-mail e senha, no iPhone e no Android. No Android também dá para entrar com a conta Google."],
  ["Como funciona o pagamento e a garantia do serviço?", "O Sonnar só aproxima as pessoas. Não verificamos identidade, qualificação ou antecedentes de quem anuncia, e não somos parte do negócio. Confira quem é a pessoa, veja as avaliações e combine tudo antes de fechar."],
  ["Como denuncio ou bloqueio alguém?", `No perfil público de qualquer usuário há as opções de denunciar e bloquear. Analisamos as denúncias em até 24 horas. Mais regras nos <a href="termos/">Termos de uso</a>.`],
  ["Como excluo minha conta e meus dados?", `Pelo próprio app: toque no seu avatar, escolha “Excluir minha conta” e confirme. É imediato. Se não tem mais acesso ao app, peça por e-mail. O passo a passo está em <a href="excluir-conta/">Excluir conta</a>.`],
  ["Quem pode usar?", "Maiores de 18 anos. Menores só com permissão e supervisão do responsável legal."],
];
const faqLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a.replace(/<[^>]+>/g, "") } })),
    },
    {
      "@type": "MobileApplication",
      name: "Sonnar",
      operatingSystem: "iOS, Android",
      applicationCategory: "LifestyleApplication",
      description: "Encontre quem presta serviço perto de você, agora.",
      downloadUrl: [IOS_URL, ANDROID_URL],
      offers: { "@type": "Offer", price: "0", priceCurrency: "BRL" },
      url: SITE_URL + "/",
      image: SITE_URL + "/img/icon-512.png",
    },
  ],
};

const body = `
<header><div class="wrap top">
  <a class="brand" href="./"><img src="img/icon-96.png" alt="" width="38" height="38" fetchpriority="high">Sonnar</a>
  <nav aria-label="Principal"><a href="#como-funciona">Como funciona</a><a href="#prestadores">Para quem presta serviço</a><a href="#faq">Perguntas</a><a class="pill" href="#baixar">Baixar</a></nav>
</div></header>
<main id="main">
<section class="hero" style="padding-top:clamp(28px,5vw,64px)"><div class="wrap hero-grid">
  <div>
    <h1>Encontre quem presta serviço perto de você, agora.</h1>
    <p class="lede">O Sonnar é um radar de prestadores. Quem está disponível aparece na tela, ordenado pela distância até você. Sem lista parada de anúncios.</p>
    <div id="baixar">${storeButtons("", "hero")}</div>
    <p class="fine">Grátis para baixar. iPhone e Android.</p>
    <div class="qr">${qrSvg}<span>No computador? Aponte a câmera do celular para o código e abra a loja certa.</span></div>
  </div>
  <div class="radar-wrap">
    <div class="radar" role="img" aria-label="Radar do Sonnar: você no centro e prestadores de serviço aparecendo a diferentes distâncias">
      ${ringsSvg}<div class="sweep"></div>${dots}<span class="you"></span>
    </div>
    <p class="radar-cap">Exemplo ilustrativo.</p>
  </div>
</div></section>

<section id="como-funciona" class="band"><div class="wrap">
  <div class="sec-head"><h2>Do radar à conversa em três toques</h2></div>
  <ol class="steps">
    <li><h3>Abra o radar</h3><p>Veja quem está transmitindo agora, por distância. Busque por serviço ou filtre por categoria.</p></li>
    <li><h3>Toque num resultado</h3><p>O perfil mostra o que a pessoa faz, o que dizem sobre ela e os contatos que ela publicou.</p></li>
    <li><h3>Fale e combine</h3><p>Converse pelo chat do app ou pelos contatos do perfil. Preço e pagamento ficam entre vocês.</p></li>
  </ol>
</div></section>

<section id="prestadores"><div class="wrap">
  <div class="sec-head"><h2>Para quem procura. Para quem presta.</h2><p>O mesmo radar serve aos dois lados: um encontra, o outro é encontrado.</p></div>
  <div class="two">
    <div class="side"><h3>Procura um serviço</h3><p>Resolva o que é urgente com quem está perto e disponível.</p>
      <ul><li>Resultados ordenados por distância</li><li>Perfil com avaliações de quem já conversou</li><li>Chat dentro do app, sem passar seu número</li><li>Bloqueio e denúncia em qualquer perfil</li></ul></div>
    <div class="side pro"><h3>Presta serviço</h3><p>Apareça para quem está por perto, na hora em que você pode atender.</p>
      <ul><li>Monte seu perfil com foto, descrição e contatos</li><li>Publique anúncios e defina até onde você atende</li><li>Ligue e desligue a transmissão quando quiser</li><li>Sem comissão sobre o que você cobra</li></ul></div>
  </div>
</div></section>

<section id="telas" class="band"><div class="wrap">
  <div class="sec-head"><h2>O app por dentro</h2></div></div>
  <div class="phones">
    <figure class="phone-fig"><div class="phone" role="img" aria-label="Tela do radar com três prestadores no mapa e uma lista de resultados por distância"><div class="ui"><div class="bar">Buscar serviço</div><div class="map">${miniMap}</div>
      <div class="sheet"><div class="row"><span>Eletricista</span><span>300 m</span></div><div class="row"><span>Diarista</span><span>700 m</span></div><div class="row"><span>Encanador</span><span>1,2 km</span></div></div></div></div>
      <figcaption>Radar: quem está por perto, em ordem de distância.</figcaption></figure>
    <figure class="phone-fig"><div class="phone" role="img" aria-label="Tela de perfil de prestador com avaliações e botão de conversar"><div class="ui c"><div class="av">E</div><div class="h4">Eletricista residencial</div><div class="stars" aria-hidden="true">★★★★★</div>
      <div style="text-align:left"><span class="chip">Instalação</span><span class="chip">Reparos</span><span class="chip">Atende até 5 km</span></div>
      <span class="btnx">Conversar no app</span><span class="btnx ghost">Denunciar ou bloquear</span></div></div>
      <figcaption>Perfil: o que a pessoa faz, avaliações e contatos.</figcaption></figure>
    <figure class="phone-fig"><div class="phone" role="img" aria-label="Tela de anunciar com a transmissão ligada e o raio de atendimento"><div class="ui"><div class="h4" style="margin-top:6px">Anunciar</div>
      <div class="sw"><span>Sonar ligado</span><span class="tg"></span></div>
      <div class="sw" style="display:block"><span>Raio de atendimento</span><div class="rng"></div><span style="color:var(--mute)">até 5 km</span></div>
      <span class="btnx">Criar anúncio</span></div></div>
      <figcaption>Anunciar: você liga, desliga e escolhe até onde vai.</figcaption></figure>
  </div>
  <p class="disc">Telas ilustrativas do app.</p>
</section>

<section id="controle"><div class="wrap">
  <div class="sec-head"><h2>Sua localização, sob seu controle</h2><p>O Sonnar trabalha com posição, então as regras são claras e estão dentro do app.</p></div>
  <div class="ctrl">
    <div><h3>Só com consentimento</h3><p>A transmissão da sua posição só começa depois do seu aceite e com o anúncio ligado.</p></div>
    <div><h3>Você pausa quando quiser</h3><p>O aparelho avisa enquanto a transmissão está ativa. Ao parar, sua posição é apagada do servidor.</p></div>
    <div><h3>Ninguém vê o ponto exato</h3><p>Outros usuários recebem uma posição aproximada, de cerca de 100 metros.</p></div>
    <div><h3>Bloqueie e denuncie</h3><p>Denúncias são analisadas em até 24 horas. Não há tolerância com conteúdo ofensivo.</p></div>
    <div><h3>Conversa dentro do app</h3><p>Fale com o prestador sem precisar passar seu telefone.</p></div>
    <div><h3>Exclua tudo quando quiser</h3><p>“Excluir minha conta” no perfil apaga seus dados na hora. <a href="excluir-conta/" style="color:var(--phos)">Veja como</a>.</p></div>
  </div>
</div></section>

<section id="faq" class="band"><div class="wrap">
  <div class="sec-head"><h2>Perguntas frequentes</h2></div>
  <div class="faq">${faqs.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
</div></section>

<section class="final"><div class="wrap">
  <h2>Abra o radar e veja quem está perto.</h2>
  ${storeButtons("", "rodape")}
</div></section>
</main>`;

export const home = () =>
  page({
    title: "Sonnar: encontre quem presta serviço perto de você, agora",
    desc: "O Sonnar é um radar de prestadores de serviço. Veja quem está disponível perto de você, converse no app e combine direto. Baixe grátis para iPhone e Android.",
    path: "/",
    root: "",
    body,
    jsonld: `<script type="application/ld+json">${JSON.stringify(faqLd)}</script>`,
  });
