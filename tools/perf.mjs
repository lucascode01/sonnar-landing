import lighthouse from "lighthouse"; import * as CL from "chrome-launcher";
const ch = await CL.launch({ chromePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", chromeFlags: ["--headless=new"] });
for (let i=0;i<3;i++){const r = await lighthouse(process.argv[2], { port: ch.port, output: "json", logLevel: "error", formFactor: "mobile", onlyCategories: ["performance"] });
const a=r.lhr.audits; console.log(Math.round(r.lhr.categories.performance.score*100), ["first-contentful-paint","largest-contentful-paint","total-blocking-time","cumulative-layout-shift","speed-index"].map(k=>k.slice(0,4)+":"+a[k].displayValue).join(" "));
if(i==0) console.log(" LCP el:", a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0,100));}
await ch.kill();
