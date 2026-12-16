import puppeteer from "puppeteer-core";
const [,, url, sel, out, w=390, h=844] = process.argv;
const b = await puppeteer.launch({executablePath:"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",headless:true});
const p = await b.newPage(); await p.setViewport({width:+w,height:+h,deviceScaleFactor:1.5,isMobile:+w<700});
await p.goto(url,{waitUntil:"networkidle0"});
const el = await p.$(sel); await el.scrollIntoView(); await new Promise(r=>setTimeout(r,400));
await el.screenshot({path:out}); await b.close();
