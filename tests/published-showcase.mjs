import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {JSDOM} from 'jsdom';
import {preparePages} from '../scripts/prepare-pages.mjs';
import {verifyLocationDirectory} from './location-directory.mjs';
import {syncBranchPages} from '../scripts/branch-pages.mjs';

const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ebc-showcase-'));
const origin='https://ebcconstructionllc.com';
try {
  const out=preparePages(path.join(dir,'site'));
  syncBranchPages(out, {check: true});
  await verifyLocationDirectory(out, origin);
  const read=file=>fs.readFileSync(path.join(out,file),'utf8');
  const entries=[...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match=>new URL(match[1]));
  const names=new Set(entries.map(url=>url.pathname.slice(1)||'index.html'));
  assert.equal(names.size,entries.length);
  const sitemap = new JSDOM(read('sitemap.xml'), {contentType:'application/xml'}).window.document;
  const videoNS = 'http://www.google.com/schemas/sitemap-video/1.1';
  const clips = new Set();
  for (const video of sitemap.getElementsByTagNameNS(videoNS,'video')) {
    const field = name => video.getElementsByTagNameNS(videoNS,name)[0].textContent;
    const url = new URL(video.parentElement.getElementsByTagName('loc')[0].textContent);
    assert.match(url.pathname, /^\/story-[a-z0-9-]+\.html$/);
    const page = new JSDOM(read(url.pathname.slice(1)), {url:url.href}).window.document;
    const players = page.querySelectorAll('video[controls]');
    assert.equal(players.length, 1, url.href);
    assert.equal(field('content_loc'), players[0].src);
    assert.equal(field('thumbnail_loc'), players[0].poster);
    assert.equal(field('title'), players[0].getAttribute('aria-label'));
    assert.equal(field('description'), page.querySelector('meta[name="description"]').content);
    assert.ok(!clips.has(players[0].src), url.href);
    clips.add(players[0].src);
  }
  assert.ok(clips.size >= 6, 'Expected the six original single-video stories');
  for (const area of ['greer-sc','greenville-sc']) {
    const page = new JSDOM(read(area+'.html'), {url:origin+'/'+area+'.html'}).window.document;
    const quote = new URL(page.querySelector('.ebc-local .ebc-quote').href);
    assert.equal(quote.searchParams.get('area'), area);
    assert.equal(quote.searchParams.get('service'), 'driveway');
    assert.equal(quote.hash, '#estimate-form');
    assert.match(page.title, /Concrete Driveway/);
  }
  for (const url of entries) {
    const name=url.pathname.slice(1)||'index.html';
    const html=read(name);
    assert.ok(html.includes('<link rel="canonical" href="'+url.href+'">'),name);
    assert.doesNotMatch(html,/noindex|Formulario de prueba|Preview form|instagram\.com/i,name);
    assert.ok(html.includes('href="./films.html"')&&html.includes('href="./service-areas.html"'),name);
    for (const [,value] of html.matchAll(/\b(?:src|href|poster|data-cin-src)="([^"]+)"/g)) {
      const asset=new URL(value.replaceAll('&amp;','&'),url);
      if (asset.origin!==origin) continue;
      assert.ok(fs.existsSync(path.join(out,decodeURIComponent(asset.pathname).slice(1)||'index.html')),name+' '+value);
    }
  }
  assert.equal([...names].filter(name=>name.includes('-county-')).length,35);
  assert.ok(names.has('driveway-extensions.html')&&names.has('concrete-steps.html')&&names.has('sod-installation.html'));
  assert.ok(read('index.html').includes('https://www.facebook.com/EdgarAguilarEBC/'));
  assert.ok(read('california-style.html').includes('story-large-diamond-driveway.html'));
  const dom=new JSDOM(read('contact.html'),{url:origin+'/contact.html?service=welding&interest=welding&area=greenville-county-sc',runScripts:'outside-only'});
  const w=dom.window;
  try {
    for(const file of ['site-pages-data.js','film-library.js','layout.js','brand.js','cinema.js','content-pages.js']) w.eval(read(file));
    const main=w.document.querySelector('main');
    w.EBCContact.mount(main,false);
    let form=main.querySelector('form');
    assert.equal(form.elements.service.value,'welding');
    assert.match(form.elements.location.value,/Greenville/i);
    assert.equal(form.action,'https://tcjtodjxxszhhmsvqtge.supabase.co/functions/v1/submit-website-lead');
    form.elements.name.value='Example Customer';form.elements.phone.value='8645550100';form.elements.consent.checked=true;
    const notes='Sample test only';form.elements.description.value=notes;
    main.innerHTML=w.EBCPages.render('contact',true);
    w.EBCContact.mount(main,true);
    form=main.querySelector('form');
    assert.equal(form.elements.description.value,notes);
    assert.equal(form.elements.consent.checked,true);
    let attempts=0;
    w.fetch=async (_url,config)=>{
      attempts++;
      assert.equal(config.method,'POST');assert.match(config.body.get('project'),/Sample test only/);
      assert.equal(config.body.get('locale'),'es');
      if(attempts===1) return {ok:false,json:async()=>({error:'SERVICE_UNAVAILABLE'})};
      return {ok:true,json:async()=>({ok:true,reference:'TEST-123',emailNotified:true})};
    };
    const send=()=>form.onsubmit(new w.Event('submit',{cancelable:true}));
    await send();assert.match(form.querySelector('output').textContent,/Llama/);
    await send();assert.match(form.querySelector('output').textContent,/TEST-123/);
    await send();assert.equal(attempts,2);
    assert.ok(form.querySelector('.ec-detail-link').href.includes('area=greenville-county-sc'));
  } finally { w.close(); }
  console.log('Published catalog, media paths, navigation, coverage, language and estimate submission states verified.');
} finally { fs.rmSync(dir,{recursive:true,force:true}); }
