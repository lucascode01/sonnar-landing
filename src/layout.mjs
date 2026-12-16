import fs from "node:fs";
import QRCode from "qrcode";
import { SITE_URL, PIXEL_ID, IOS_URL, ANDROID_URL, EMPRESA } from "./site.mjs";

const css = fs.readFileSync(new URL("./styles.css", import.meta.url), "utf8");

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export function storeButtons(root, where) {
  return `<div class="stores">
    <a class="ios" href="${IOS_URL}" data-store="ios" data-where="${where}" rel="noopener"><img src="${root}img/badge-appstore.svg" alt="Baixar na App Store" width="120" height="40"></a>
    <a class="and" href="${ANDROID_URL}" data-store="android" data-where="${where}" rel="noopener"><img src="${root}img/badge-play.png" alt="Disponível no Google Play" width="400" height="154"></a>
  </div>`;
}

export const qrSvg = await QRCode.toString(`${SITE_URL}/ir/?utm_source=qr&utm_medium=site&utm_campaign=desktop`, {
  type: "svg", margin: 0, errorCorrectionLevel: "M", color: { dark: "#040705", light: "#ffffff" },
});

const osScript = `<script>(function(){var u=navigator.userAgent||"";var c=document.documentElement.classList;if(/android/i.test(u))c.add("is-android");else if(/iphone|ipad|ipod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1))c.add("is-ios")})()</script>`;

const consentBlock = PIXEL_ID ? `
<div class="consent" id="consent" role="dialog" aria-label="Cookies e privacidade" hidden>
  <p>Usamos o Pixel da Meta para medir se nossos anúncios levam à instalação do app. Ele só liga se você aceitar. <a href="__ROOT__privacidade/#site">Saiba mais</a></p>
  <div><button type="button" data-c="no">Recusar</button><button type="button" class="ok" data-c="yes">Aceitar</button></div>
</div>
<script>(function(){var K="sonnar-consent",P="${PIXEL_ID}",b=document.getElementById("consent");
function load(){if(window.fbq)return;!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",P);fbq("track","PageView");
document.addEventListener("click",function(e){var a=e.target.closest("[data-store]");if(a)fbq("trackCustom","ClickStore",{store:a.dataset.store,where:a.dataset.where})})}
var v=localStorage.getItem(K);if(v==="yes")load();else if(!v)b.hidden=false;
b.addEventListener("click",function(e){var c=e.target.dataset.c;if(!c)return;localStorage.setItem(K,c);b.hidden=true;if(c==="yes")load()});
window.sonnarConsentReset=function(){localStorage.removeItem(K);b.hidden=false};
})()</script>` : "";

export function page({ title, desc, path, root, body, kind = "site", noindex = false, jsonld = "", ogImage = "img/og.png", headExtra = "" }) {
  const url = `${SITE_URL}${path}`;
  const og = `${SITE_URL}/${ogImage}`;
  const bodyClass = kind === "doc" ? "doc-body" : "";
  const cookieLink = PIXEL_ID ? ` · <a href="#" onclick="sonnarConsentReset();return false">Preferências de cookies</a>` : "";
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
${noindex ? '<meta name="robots" content="noindex,follow">' : '<meta name="robots" content="index,follow,max-image-preview:large">'}
<meta name="theme-color" content="#040705">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Sonnar">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Radar verde do Sonnar mostrando prestadores de serviço por perto">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="${root}img/favicon.png">
<link rel="apple-touch-icon" href="${root}img/apple-touch-icon.png">
<link rel="manifest" href="${root}manifest.webmanifest">
<link rel="preload" href="${root}fonts/display-800.woff2" as="font" type="font/woff2" crossorigin>
<style>${css.replaceAll("__ROOT__", root)}</style>
${jsonld}
${headExtra}
${osScript}
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Ir para o conteúdo</a>
${body.replaceAll("__ROOT__", root)}
${kind === "go" ? "" : `<footer class="${kind === "doc" ? "doc-foot" : ""}"><div class="wrap">
  <div class="foot">
    <div><h2>Sonnar</h2><p>Encontre quem presta serviço perto de você, agora.</p>
    <address style="margin-top:14px">${EMPRESA.mei}<br>CNPJ ${EMPRESA.cnpj}<br>${EMPRESA.endereco}</address></div>
    <div><h2>Páginas</h2><ul>
      <li><a href="${root}">Início</a></li>
      <li><a href="${root}privacidade/">Política de privacidade</a></li>
      <li><a href="${root}termos/">Termos de uso</a></li>
      <li><a href="${root}excluir-conta/">Excluir conta</a></li></ul></div>
    <div><h2>Contato</h2><ul>
      <li><a href="mailto:${EMPRESA.email}">${EMPRESA.email}</a></li>
      <li><a href="${IOS_URL}" rel="noopener">App Store</a></li>
      <li><a href="${ANDROID_URL}" rel="noopener">Google Play</a></li></ul>
    <p style="margin-top:12px">Dúvidas, denúncias e pedidos sobre seus dados.</p></div>
  </div>
  <p class="copy">© 2026 Sonnar${cookieLink}. App Store é marca da Apple Inc. Google Play é marca da Google LLC.</p>
</div></footer>`}
${consentBlock.replaceAll("__ROOT__", root)}
</body>
</html>`;
}

export function docPage({ title, desc, path, h1, meta, intro, toc, content }) {
  const root = "../";
  const tocHtml = toc ? `<nav class="toc" aria-label="Nesta página">${toc.map(([id, t]) => `<a href="#${id}">${t}</a>`).join("")}</nav>` : "";
  return page({
    title, desc, path, root, kind: "doc",
    body: `<header class="doc-top"><div class="wrap top"><a class="brand" href="${root}"><img src="${root}img/icon-96.png" alt="" width="38" height="38">Sonnar</a><nav aria-label="Principal"><a class="pill" href="${root}#baixar">Baixar o app</a></nav></div></header>
<main id="main" class="doc"><div class="wrap">
<h1>${h1}</h1><p class="meta">${meta}</p>
${intro ? `<p class="intro">${intro}</p>` : ""}
${tocHtml}
${content}
</div></main>`,
  });
}
