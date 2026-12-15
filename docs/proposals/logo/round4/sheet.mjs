import { chromium } from 'playwright'; import fs from 'node:fs';
const [dir, outPng, ...names] = process.argv.slice(2);
const items = names.map(n => ({ n, dark: fs.readFileSync(`${dir}/${n}.svg`, 'utf8'), light: fs.readFileSync(`${dir}/${n}-light.svg`, 'utf8') }));
const html = `<!doctype html><body style="margin:0;background:#fff;font:13px monospace;color:#1b1a17">
<div id=g style="display:grid;grid-template-columns:repeat(4,300px);gap:28px;padding:24px"></div><script>
const items=${JSON.stringify(items)};
const load=s=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.src='data:image/svg+xml;base64,'+btoa(s)});
async function px(src,sz,k){const im=await load(src);const c=document.createElement('canvas');c.width=sz;c.height=sz;c.getContext('2d').drawImage(im,0,0,sz,sz);
 const z=document.createElement('canvas');z.width=sz*k;z.height=sz*k;const x=z.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(c,0,0,sz*k,sz*k);return [z,c];}
(async()=>{for(const it of items){const col=document.createElement('div');col.innerHTML='<div style="margin-bottom:6px">'+it.n+'</div>';
 const row=document.createElement('div');row.style.cssText='display:flex;gap:8px';
 for(const s of [it.light,it.dark]){const i=await load(s);i.width=146;i.height=146;row.append(i);} col.append(row);
 for(const [bg,src] of [['#dee1e6',it.light],['#202124',it.dark]]){const st=document.createElement('div');st.style.cssText='background:'+bg+';padding:8px;margin-top:8px;display:flex;gap:12px;align-items:center';
  for(const [sz,k] of [[16,5],[32,2]]){const [z,c]=await px(src,sz,k);st.append(z,c);} col.append(st);}
 document.getElementById('g').append(col);} document.body.dataset.done=1;})();</script>`;
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium' });
const p = await b.newPage({ viewport: { width: 1350, height: 400 }, deviceScaleFactor: 1 });
await p.setContent(html); await p.waitForSelector('body[data-done]'); await p.screenshot({ path: outPng, fullPage: true }); await b.close();
