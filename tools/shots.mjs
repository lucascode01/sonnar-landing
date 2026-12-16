import puppeteer from "puppeteer-core";
const base = process.argv[2] || "http://localhost:8123";
const b = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: true });
const pages = { home: "/", privacidade: "/privacidade/", termos: "/termos/", "excluir-conta": "/excluir-conta/" };
for (const [dev, vp] of [["desktop", { width: 1440, height: 900 }], ["mobile", { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]]) {
  for (const [n, p] of Object.entries(pages)) {
    const pg = await b.newPage(); await pg.setViewport(vp);
    await pg.goto(base + p, { waitUntil: "networkidle0" });
    const w = await pg.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
    console.log(dev, n, "scrollWidth/viewport", w.join("/"));
    await pg.screenshot({ path: `shots/${n}-${dev}.png`, fullPage: true });
    if (n === "home") await pg.screenshot({ path: `shots/hero-${dev}.png` });
    await pg.close();
  }
}
await b.close();
