import puppeteer from "puppeteer-core";
const base = process.argv[2];
const b = await puppeteer.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true});
for (const w of [320,768,1024,1440]) {
  const p = await b.newPage(); await p.setViewport({width:w,height:w<700?700:900,deviceScaleFactor:1,isMobile:w<700});
  await p.goto(base+"/",{waitUntil:"networkidle0"});
  const sw = await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth]);
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){scrollTo(0,y);await new Promise(r=>setTimeout(r,60))}scrollTo(0,0)});
  await new Promise(r=>setTimeout(r,500));
  console.log(w, "scrollW/vw", sw.join("/"));
  await p.screenshot({path:`/tmp/sshots/w${w}.png`,fullPage:true}); await p.close();
}
await b.close();
