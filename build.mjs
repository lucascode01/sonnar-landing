import fs from "node:fs";
import path from "node:path";
import { SITE_URL, IOS_URL, ANDROID_URL, PIXEL_ID } from "./src/site.mjs";
import { page, storeButtons } from "./src/layout.mjs";
import { home } from "./src/home.mjs";
import { privacidade, termos, excluir } from "./src/legal.mjs";

const OUT = "docs";
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync("public", OUT, { recursive: true });
const write = (p, c) => { fs.mkdirSync(path.dirname(path.join(OUT, p)), { recursive: true }); fs.writeFileSync(path.join(OUT, p), c); };

write("index.html", home());
write("privacidade/index.html", privacidade());
write("termos/index.html", termos());
write("excluir-conta/index.html", excluir());

// Smart link: detecta o SO e abre a loja certa, repassando utm_* à Play (referrer).
const goBody = `<main id="main" class="go"><div>
<img src="../img/icon-192.png" alt="" width="96" height="96" style="margin:auto;border-radius:22px">
<h1>Abrindo a loja…</h1><p>Se nada acontecer, escolha a sua:</p>
<div style="margin-top:22px">${storeButtons("../", "ir")}</div>
<p style="margin-top:22px"><a href="../" style="color:var(--phos)">Conhecer o Sonnar</a></p></div></main>
<script>(function(){var u=navigator.userAgent||"",q=location.search.replace(/^\\?/,"");
var ios=/iphone|ipad|ipod/i.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1),and=/android/i.test(u);
var t=null;if(ios)t=${JSON.stringify(IOS_URL)};
else if(and){t=${JSON.stringify(ANDROID_URL)};if(q)t+="&referrer="+encodeURIComponent(q.slice(0,900))}
if(t)location.replace(t);else location.replace("../"+(q?"?"+q:""))})()</script>`;
write("ir/index.html", page({ title: "Baixar o Sonnar", desc: "Abrindo a loja do seu celular para baixar o Sonnar.", path: "/ir/", root: "../", kind: "go", noindex: true, body: goBody, headExtra: '<noscript><meta http-equiv="refresh" content="0; url=../"></noscript>' }));

write("404.html", page({ title: "Página não encontrada — Sonnar", desc: "Página não encontrada.", path: "/404.html", root: "/sonnar-landing/".replace("/sonnar-landing/", process.env.NOT_FOUND_ROOT ?? new URL(SITE_URL).pathname.replace(/\/?$/, "/")), kind: "go", noindex: true,
  body: `<main id="main" class="go"><div><h1>Não achamos essa página</h1><p><a href="__ROOT__" style="color:var(--phos)">Voltar ao início</a></p></div></main>` }));

write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`);
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["/", "/privacidade/", "/termos/", "/excluir-conta/"].map((p) => `<url><loc>${SITE_URL}${p}</loc></url>`).join("\n")}\n</urlset>\n`);
write("manifest.webmanifest", JSON.stringify({ name: "Sonnar", short_name: "Sonnar", lang: "pt-BR", start_url: "./", display: "browser", background_color: "#040705", theme_color: "#040705", icons: [{ src: "img/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "img/icon-512.png", sizes: "512x512", type: "image/png" }] }));
write(".nojekyll", "");
if (!SITE_URL.includes("github.io")) write("CNAME", new URL(SITE_URL).hostname + "\n");
console.log("ok", SITE_URL, PIXEL_ID ? "pixel:" + PIXEL_ID : "pixel:off");
