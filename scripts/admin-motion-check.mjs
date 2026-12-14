import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {chromium} from 'playwright';
const root=resolve('out');
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.txt':'text/plain; charset=utf-8','.json':'application/json','.woff2':'font/woff2','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
const server=createServer(async(req,res)=>{
 try {
  const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  if(!pathname.startsWith('/reptilezoy/')){res.writeHead(404).end();return}
  let file=resolve(root,'.'+pathname.slice('/reptilezoy'.length));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return}
  if((await stat(file)).isDirectory())file=resolve(file,'index.html');
  res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(await readFile(file));
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port+'/reptilezoy';
let browser;
try{
 browser=await chromium.launch({headless:true});
 const page=await browser.newPage({viewport:{width:1440,height:1000}});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(origin+'/admin/');
 await page.locator('.rza-motion-page').waitFor();
 // Wait for entrance to finish before comparing static hover geometry.
 await page.waitForFunction(()=>getComputedStyle(document.querySelector('.rza-motion-page')).transform==='none');
 const kpi=page.locator('.rza-kpi-link').first();
 const before=await kpi.boundingBox();await kpi.hover();await page.waitForTimeout(220);const after=await kpi.boundingBox();
 assert.ok(before&&after&&['x','y','width','height'].every(k=>Math.abs(before[k]-after[k])<.5),'KPI hover shifts layout');
 assert.equal(await page.locator('.rza-kpi-link').count(),4);
 await page.getByRole('heading',{name:'Produk perlu perhatian',exact:true}).waitFor();
 assert.equal(await page.locator('.rza-sidebar').getByRole('link',{name:'Pesanan',exact:true}).count(),0);
 assert.equal(await page.locator('.rza-content').getByText('Buat Pesanan Manual',{exact:true}).count(),0);
 const dead=await page.evaluate(()=>Array.from(document.querySelectorAll('a[href]')).map(a=>a.getAttribute('href')).filter(h=>h&&/\/admin\/pesanan(?:-|\/|$)/.test(h)));
 assert.deepEqual(dead,[]);
 for(const route of ['pesanan','pesanan-tambah','pesanan-detail','pesanan-edit'])assert.equal((await page.request.get(origin+'/admin/'+route+'/')).status(),404);
 assert.equal((await page.request.get(origin+'/konfirmasi-pemesanan/')).status(),200);
 await page.locator('.rza-profile').click();
 await page.locator('.rza-profile-pop.is-visible').waitFor();
 await page.keyboard.press('Escape');
 await page.waitForFunction(()=>document.querySelector('.rza-profile-pop').getAttribute('aria-hidden')==='true');
 await page.evaluate(()=>window.__adminMotionNavigationMarker='persist');
 await page.locator('.rza-sidebar').getByRole('link',{name:'Produk',exact:true}).click();
 await page.waitForURL('**/admin/produk/');
 await page.getByRole('heading',{name:'Daftar Produk',exact:true,level:1}).waitFor();
 assert.equal(await page.evaluate(()=>window.__adminMotionNavigationMarker),'persist','Expected client-side navigation');
 await page.getByRole('button',{name:'Filter',exact:true}).click();
 await page.locator('.rza-filter-motion.is-visible').waitFor();
 await page.getByRole('button',{name:'Filter',exact:true}).click();
 await page.waitForFunction(()=>document.querySelector('.rza-filter-motion').getAttribute('aria-hidden')==='true');
 const edit=page.getByRole('button',{name:'Quick edit Leopard Gecko',exact:true});
 await edit.click();
 await page.locator('dialog[open].rza-drawer').waitFor();
 await page.keyboard.press('Escape');
 await page.locator('dialog.is-closing').waitFor({state:'attached',timeout:3000});
 await page.locator('dialog').waitFor({state:'detached'});
 assert.equal(await edit.evaluate(el=>el===document.activeElement),true,'Focus was not restored');
 await page.getByRole('button',{name:'Tambah contoh',exact:true}).click();
 await page.getByRole('button',{name:'Simpan demo',exact:true}).click();
 await page.getByText('Wajib diisi.',{exact:true}).waitFor();
 await page.getByRole('button',{name:'Batal',exact:true}).click();
 await page.locator('dialog').waitFor({state:'detached'});
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await page.locator('.rza-motion-page').evaluate(el=>getComputedStyle(el).animationName),'none');
 await edit.click();
 await page.locator('dialog[open]').waitFor();
 assert.equal(await page.locator('dialog').evaluate(el=>getComputedStyle(el).animationName),'none');
 await page.keyboard.press('Escape');
 await page.locator('dialog').waitFor({state:'detached'});
 assert.deepEqual(errors,[]);
 await page.close();
 const mobile=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true});
 await mobile.goto(origin+'/admin/');
 await mobile.getByRole('button',{name:'Buka menu',exact:true}).click();
 await mobile.locator('.rza-sidebar.rza-open').waitFor();
 await mobile.locator('.rza-sidebar').getByRole('link',{name:'Produk',exact:true}).click();
 await mobile.waitForURL('**/admin/produk/');
 await mobile.getByRole('heading',{name:'Daftar Produk',exact:true,level:1}).waitFor();
 await mobile.waitForFunction(()=>!document.querySelector('.rza-sidebar').classList.contains('rza-open'));
 await mobile.close();
 console.log('Admin Motion V1: desktop/mobile navigation, stable hover, KPI, popover, filter, drawer, validation, focus restoration and reduced motion passed.');
}finally{await browser?.close();await new Promise(r=>server.close(r))}
