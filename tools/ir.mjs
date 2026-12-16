import puppeteer from "puppeteer-core";
const b = await puppeteer.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true});
for (const [n,ua] of [["android","Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/120 Mobile Safari/537.36"],["ios","Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148"],["desktop","Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/120"]]) {
  const p = await b.newPage(); await p.setUserAgent(ua); await p.setRequestInterception(true);
  const reqs=[]; p.on("request",r=>{ if(r.isNavigationRequest()) reqs.push(r.url()); (reqs.length>1?r.abort():r.continue()).catch(()=>{}) });
  await p.goto(process.argv[2]+"/ir/?utm_source=meta&utm_medium=paid&utm_campaign=teste&fbclid=abc",{waitUntil:"domcontentloaded"}).catch(()=>{});
  await new Promise(r=>setTimeout(r,800)); console.log(n, reqs.slice(1).map(decodeURIComponent));
  await p.close();
}
await b.close();
