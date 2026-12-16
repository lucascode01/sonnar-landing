import lighthouse from "lighthouse";
import * as CL from "chrome-launcher";
const base = process.argv[2];
const ch = await CL.launch({ chromePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", chromeFlags: ["--headless=new"] });
for (const p of ["/", "/privacidade/", "/termos/", "/excluir-conta/", "/ir/"]) for (const form of ["mobile", "desktop"]) {
  const r = await lighthouse(base + p, { port: ch.port, output: "json", logLevel: "error", formFactor: form, screenEmulation: form === "desktop" ? { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false } : undefined, throttlingMethod: form === "desktop" ? "provided" : "simulate", onlyCategories: ["performance", "accessibility", "best-practices", "seo"] });
  const c = r.lhr.categories;
  console.log(form, p, Object.values(c).map(x => x.id.slice(0,4) + ":" + Math.round(x.score * 100)).join(" "));
  for (const a of Object.values(r.lhr.audits)) if (a.score !== null && a.score < 1 && a.scoreDisplayMode === "binary" && ["accessibility","seo","best-practices"].some(k=>c[k].auditRefs.find(x=>x.id===a.id))) console.log("   !", a.id, a.title);
}
await ch.kill();
