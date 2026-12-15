import { chromium } from 'playwright'; import fs from 'node:fs';
const [dir, outPng, ...names] = process.argv.slice(2);
const items = names.map(n => ({ n, big: fs.readFileSync(`${dir}/${n}.svg`, 'utf8'),
  small: fs.existsSync(`${dir}/${n}-16.svg`) ? fs.readFileSync(`${dir}/${n}-16.svg`, 'utf8') : null }));
const html = `<!doctype html><body style="margin:0;background:#f2eee6;font:14px monospace;color:#1b1a17">
<div id=g style="display:grid;grid-template-columns:repeat(${items.length},300px);gap:24px;padding:24px"></div>
<script>
const items=${JSON.stringify(items)};
const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/svg+xml;base64,'+btoa(s)});
(async()=>{for(const it of items){const col=document.createElement('div');col.innerHTML='<div style="margin-bottom:8px">'+it.n+'</div>';
 const big=await load(it.big); big.width=200; big.height=200; col.append(big);
 for(const bg of ['#dee1e6','#202124']){ const strip=document.createElement('div'); strip.style.cssText='background:'+bg+';padding:10px;margin-top:10px;display:flex;gap:14px;align-items:center';
  for(const sz of [16,32]){ const src=sz===16&&it.small?it.small:it.big; const im=await load(src);
   const c=document.createElement('canvas'); c.width=sz; c.height=sz; c.getContext('2d').drawImage(im,0,0,sz,sz);
   const z=document.createElement('canvas'); const k=sz===16?6:3; z.width=sz*k; z.height=sz*k; const x=z.getContext('2d'); x.imageSmoothingEnabled=false; x.drawImage(c,0,0,sz*k,sz*k);
   const real=document.createElement('canvas'); real.width=sz; real.height=sz; real.getContext('2d').drawImage(c,0,0);
   strip.append(z, real);}
  col.append(strip);}
 document.getElementById('g').append(col);} document.body.dataset.done=1;})();
</script>`;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 24 + items.length * 324, height: 500 }, deviceScaleFactor: 1 });
await p.setContent(html); await p.waitForSelector('body[data-done]');
await p.screenshot({ path: outPng, fullPage: true }); await b.close();
