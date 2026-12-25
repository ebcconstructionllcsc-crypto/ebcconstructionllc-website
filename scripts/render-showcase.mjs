import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';

const origin = 'https://ebcconstructionllc.com';
const source = path.resolve(import.meta.dirname, '..');
const styles = ['brand.css','content-pages.css','cinema.css','film-dividers.css'];
const shared = ['site-pages-data.js','regional-areas.js','film-library.js','layout.js','brand.js','cinema.js','area-directory.js','content-pages.js'];
const client = [...shared,'navigation.js','analytics.js'];
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

const portfolioAndOffer = String.raw`<style>
#main #projects #project-gallery .eg-grid.by-service {display:block;grid-template-columns:none}
#project-gallery:has(.by-service .work-group) .eg-filters,#project-gallery:has(.by-service .work-group) .eg-more {display:none!important}
#project-gallery .work-group {margin:clamp(36px,6vw,82px) 0 0;scroll-margin-top:100px}
#project-gallery .work-group h4 {font:inherit;font-size:clamp(1.5rem,3vw,2.6rem);font-weight:650;line-height:1.15;letter-spacing:-.035em;margin:0 0 18px}
#project-gallery .work-photos {display:grid;gap:clamp(14px,2vw,26px);grid-template-columns:repeat(2,minmax(0,1fr))}
#main #projects .by-service .work-photos .eg-tile {grid-column:auto;grid-row:auto;aspect-ratio:4/3;width:100%}
#main #projects .by-service .work-photos .eg-tile:first-child:nth-last-child(odd) {grid-column:1/-1;aspect-ratio:2/1}
#main #projects .by-service .work-photos .eg-tile img {object-position:center}
#main #projects .by-service .work-photos .eg-tile:focus-visible {outline:3px solid currentColor;outline-offset:3px}
@media(max-width:760px){
 #project-gallery .work-photos {grid-template-columns:minmax(0,1fr)}
 #main #projects .by-service .work-photos .eg-tile:first-child:nth-last-child(odd) {aspect-ratio:4/3}
 #main #projects .by-service .work-photos .eg-tile::after {opacity:1;text-align:left}
}
.ec-estimate-form .ec-coupon {grid-column:1/-1}
.ec-estimate-form .ec-coupon small {display:block;font-size:.9rem;line-height:1.4;margin-top:.4rem}
</style>
<script>
window.addEventListener('DOMContentLoaded',function(){
 const spanish=()=>document.documentElement.lang.startsWith('es');
 const groups=[
 ['Driveways & extensions','Entradas y ampliaciones',[0,5,7,10,14,15,26]],
 ['Porches & decks','Porches y terrazas',[6,12,22,29]],
 ['Patios & stamped concrete','Patios y concreto estampado',[2,18]],
 ['Walkways & steps','Banquetas y escalones',[23,30]],
 ['Concrete slabs','Losas de concreto',[20]],
 ['Retaining walls','Muros de contención',[1,11,19,25]],
 ['Landscaping & sod','Paisajismo y césped',[4,9,17,21,28]],
 ['Welding & fabrication','Soldadura y fabricación',[3,8,13,16,24,27]]
 ];
 function arrange(grid){
   const section=grid.closest('#projects');
   if(!section || !window.EBCGallery || grid.querySelector('.work-group')) return;
   if(!section.querySelector('[data-eg-filter="all"][aria-pressed="true"]')) window.EBCGallery.select('all',false);
   grid.style.display='none';
   try {
     for(let i=0;i<50;i++){
       const more=section.querySelector('[data-eg-more]');
       if(!more || !more.textContent.includes('+')) break;
       const count=grid.children.length;
       more.click();
       if(grid.children.length<=count) break;
     }
     const photos=Array.from(grid.querySelectorAll('.eg-tile'));
     if(photos.length<31)return;
     const frag=document.createDocumentFragment();
     const used=new Set();
     function add(title,items){
       const block=document.createElement('div'),heading=document.createElement('h4'),list=document.createElement('div');
       block.className='work-group';heading.textContent=title;list.className='work-photos';
       for(const photo of items){used.add(photo);list.append(photo);}
       block.append(heading,list);frag.append(block);
     }
     groups.forEach(([en,es,ids])=>add(spanish()?es:en,ids.map(i=>photos[i])));
     const rest=photos.filter(photo=>!used.has(photo));
     if(rest.length) add(spanish()?'Más proyectos':'More projects',rest);
     grid.classList.add('by-service');grid.replaceChildren(frag);
   } finally {grid.style.removeProperty('display');}
 }
 const active=()=>Date.now()<Date.parse('2027-01-16T00:00:00-05:00');
 let saved=new URLSearchParams(location.search).get('promo')?.trim().toUpperCase()==='EBC500'?'EBC500':'';
 function coupon(form){
   if(!active() || form.querySelector('.ec-coupon'))return;
   const desc=form.querySelector('textarea[name="description"]')?.closest('label');if(!desc)return;
   const label=document.createElement('label');label.className='ec-field ec-coupon';
   label.innerHTML='<span></span><input type="text" maxlength="24" autocomplete="off" placeholder="EBC500" aria-describedby="ebc-offer-note"><small id="ebc-offer-note" role="status"></small>';
   desc.before(label);
   const input=label.querySelector('input'),note=label.querySelector('small');input.value=saved;
   const valid=()=>active() && input.value.trim().toUpperCase()==='EBC500';
   function sync(){
     saved=input.value;
     const es=spanish(),bad=active()&&saved.trim()&&!valid();
     label.querySelector('span').textContent=es?'Código de descuento (opcional)':'Promo code (optional)';
     label.hidden=!active();
     const msg=es?'Escribe EBC500 o deja el campo vacío.':'Enter EBC500 or leave blank.';
     input.setCustomValidity(bad?msg:'');
     note.textContent=bad?msg:valid()?(es?'EBC500 incluido. Descuento de 500 USD en tu estimado.':'EBC500 included. Get 500 USD off your estimate.'):(es?'Usa EBC500 para ahorrar 500 USD hasta el 15 de enero de 2027.':'Use EBC500 for 500 USD off through January 15, 2027.');
   }
   input.addEventListener('input',sync);sync();
   form.addEventListener('formdata',e=>{if(valid())e.formData.set('description',('[EBC500 - 500 USD OFF] '+(e.formData.get('description')||'')).trim());});
   form.addEventListener('reset',()=>setTimeout(sync,0));
   const until=Date.parse('2027-01-16T00:00:00-05:00')-Date.now();
   if(until>0&&until<2147483647)setTimeout(sync,until+50);
 }
 function update(){
   const grid=document.querySelector('#project-gallery .eg-grid');if(grid)arrange(grid);
   document.querySelectorAll('.ec-estimate-form').forEach(coupon);
 }
 update();new MutationObserver(update).observe(document.getElementById('main'),{childList:true,subtree:true});
});
</script>`;

const projectIntro = String.raw`<style>
#main .cp-page:has(.service-portfolio) .cp-hero{height:auto;min-height:0;padding:clamp(42px,5vw,74px) 0 36px;display:grid;align-items:center}
#main .cp-page:has(.service-portfolio) .cp-hero-content{position:relative;inset:auto;min-height:0;width:100%;padding:0}
#main .cp-page:has(.service-portfolio) .cp-hero h1{font-size:clamp(2.1rem,5vw,4rem)}
#main #projects.service-portfolio{padding:clamp(24px,4vw,52px) 0;scroll-margin-top:85px}
#main .service-portfolio .eg-heading,#main .service-portfolio .eg-showcase{display:none}
#main .service-portfolio .eg-collection{margin:0;padding:0;border:0;scroll-margin-top:90px}
#main .service-portfolio .work-group:first-child{margin-top:22px}
#main .service-portfolio .eg-wrap{width:min(96%,1440px);margin-inline:auto}
#main .service-portfolio .work-group h4{padding-inline:4px}
@media(max-width:760px){#main .cp-page:has(.service-portfolio) .cp-hero p{display:none}#main .cp-page:has(.service-portfolio) .cp-hero{padding:34px 0 24px}}
</style>
<script>
window.addEventListener('DOMContentLoaded',function(){
 const main=document.getElementById('main');
 function install(){
   const directory=main.querySelector('#cp-directory');
   if(!directory || !window.EBCGallery)return;
   const es=document.documentElement.lang.startsWith('es');
   const old=main.querySelector('.service-portfolio');
   if(old && old.dataset.locale===String(es))return;
   if(old)old.remove();
   const anchor=main.querySelector('.cp-project-nav') || directory;
   anchor.insertAdjacentHTML('beforebegin',window.EBCGallery.html(es));
   const gallery=anchor.previousElementSibling;
   gallery.classList.add('service-portfolio');gallery.dataset.locale=String(es);
   gallery.setAttribute('aria-labelledby','portfolio-heading');
   const heading=gallery.querySelector('.eg-collection h3');
   heading.id='portfolio-heading';heading.textContent=es?'Fotos por servicio':'Photos by service';
   const explore=main.querySelector('.cp-actions a[href="#cp-directory"]');
   if(explore)explore.href='#project-gallery';
   window.EBCGallery.mount(gallery,es);
 }
 install();const watch=new MutationObserver(install);watch.observe(main,{childList:true,subtree:true});watch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
});
</script>`;

export function renderShowcase(output) {
  const ctx = vm.createContext({console, URL, URLSearchParams, Map, Set});
  ctx.window = ctx;
  for (const file of shared) vm.runInContext(fs.readFileSync(path.join(source,file),'utf8'), ctx, {filename:file});
  const greerScript = 'greer-page.js';
  const greerSource = fs.readFileSync(path.join(source, greerScript));
  vm.runInContext(greerSource.toString(), ctx, {filename: greerScript});
  fs.writeFileSync(path.join(output, greerScript), greerSource);
  const greerVersion = createHash('sha256').update(greerSource).digest('hex').slice(0, 12);
  const catalog = ctx.EBCPageCatalog.pages;
  const versioned = {};
  for (const file of [...styles,...client]) {
    const bytes = fs.readFileSync(path.join(source,file));
    fs.writeFileSync(path.join(output,file),bytes);
    versioned[file] = './'+file+'?v='+createHash('sha256').update(bytes).digest('hex').slice(0,12);
  }
  for (const directory of ['media','photos']) fs.cpSync(path.join(source,directory),path.join(output,directory),{recursive:true});
  // The detailed intake keeps its existing photo selection, address lookup, review and recovery flows.
  const detailed = fs.readFileSync(path.join(output,'contact.html'),'utf8')
    .replace('</head>','<meta name="robots" content="noindex,follow"></head>')
    .replace('<a href="news.html" data-en="Updates"', '<a href="films.html" data-en="Videos" data-es="Videos">Videos</a><a href="service-areas.html" data-en="Service areas" data-es="Cobertura">Service areas</a><a href="news.html" data-en="Updates"')
    .replace(/<a[^>]+href="https:\/\/www\.instagram\.com\/[^"]+"[^>]*>[\s\S]*?<\/a>/gi,'')
    .replace(/[ \t]+$/gm, '');
  fs.writeFileSync(path.join(output,'estimate-request.html'),detailed);
  const oldHome=fs.readFileSync(path.join(output,'index.html'),'utf8');
  const organization=oldHome.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/)?.[0]||'';
  const verification=oldHome.match(/<meta name="google-site-verification"[^>]+>/)?.[0]||'';
  const stylesheet=styles.map(file=>'<link rel="stylesheet" href="'+versioned[file]+'">').join('');
  function pageHtml(slug, page) {
    const home=slug==='index', canonical=home?origin+'/':origin+'/'+slug+'.html';
    const heading=home?'California Style Concrete':(page.heading || page.title)[0].replace(/[.\s]+$/,'');
    const intro=home?'California Style driveways, patios and outdoor spaces in Upstate South Carolina. Explore the project gallery or request an estimate from Edgar.':page.intro[0];
    const title=escape(heading)+' | EBC Construction LLC';
    const poster=home||slug==='california-style'?ctx.EBCFilmLibrary.background.poster:page.cover;
    const socialImage=escape(new URL(poster || './photos/hero-patio.webp',origin).href);
    const nav=ctx.EBCLayout.links(false,slug);
    const includeDirectory = slug === 'service-areas' || page.kind === 'state';
    const pageScripts = slug === 'greer-sc' ? [...client] : client;
    if (slug === 'greer-sc') {
      pageScripts.splice(pageScripts.indexOf('navigation.js'), 0, greerScript);
      versioned[greerScript] = './' + greerScript + '?v=' + greerVersion;
    }
    const javascript = pageScripts.filter(file => file !== 'area-directory.js' || includeDirectory)
      .map(file => '<script defer src="' + versioned[file] + '"></script>').join('');
    const locationData = page.kind === 'state'
      ? JSON.parse(fs.readFileSync(path.join(source, 'assets', 'locations', page.state.toLowerCase() + '.json'), 'utf8'))
      : null;
    const body=home?ctx.EBCLayout.home(false):ctx.EBCPages.render(slug,false,locationData);
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${escape(intro)}"><link rel="canonical" href="${canonical}">
<meta name="ebc-release" content="project-films-dec11"><meta name="theme-color" content="#151515">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${escape(intro)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${socialImage}">
${home?verification+organization:''}<link rel="icon" href="./photos/logo.png"><link rel="preload" href="./assets/fonts/raleway-latin.woff2" as="font" type="font/woff2" crossorigin>
${home||slug==='california-style'?'<link rel="preload" href="'+escape(poster)+'" as="image" fetchpriority="high">':''}
${stylesheet}${home?'<link rel="stylesheet" href="./assets/reference-motion.css?v=portfolio-1">'+portfolioAndOffer:slug==='projects'?'<link rel="stylesheet" href="./assets/reference-motion.css?v=portfolio-1">'+projectIntro+portfolioAndOffer:''}${javascript}<noscript><style>.ec-estimate-form,.quick-contact,.cinema-back-controls{display:none}.ebs-reveal{opacity:1;transform:none}.basic-links{display:flex;flex-wrap:wrap;gap:1rem;padding:1rem}.site-top{position:static;background:#171717}</style></noscript></head>
<body><a class="shell-skip" href="#main">Skip to content</a><header class="site-top"><div class="site-nav"><a href="./index.html" aria-label="EBC Construction" class="ebc-lockup"><span class="ebc-mark"></span><span class="ebc-wordmark">EBC<small>Construction LLC</small></span></a><nav class="nav-wide" aria-label="Main navigation">${nav}</nav></div><noscript><nav class="basic-links">${nav}</nav></noscript></header>
<main id="main" tabindex="-1">${body}</main><div class="footer-host"><footer class="basic-links"><a href="tel:+18644502954">Edgar · (864) 450-2954</a> · <a href="sms:+18644502954">Text Edgar</a> · <a href="./contact.html">Free estimate</a></footer></div><aside class="quick-contact"></aside></body></html>`;
  }
  for (const [slug, page] of Object.entries(catalog)) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid page name '+slug);
    fs.writeFileSync(path.join(output,slug+'.html'),pageHtml(slug,page) + (slug === 'index' || slug === 'projects' ? '\n' : ''));
  }
  // Keep older shared homepage links, including their query strings and fragments.
  for (const alias of ['signature','legacy']) {
    fs.writeFileSync(path.join(output,alias+'.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>EBC Construction LLC</title><link rel="canonical" href="'+origin+'/"><script>location.replace("./index.html"+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=./index.html"></head><body><a href="./index.html">EBC Construction LLC</a></body></html>');
  }
  const urls=Object.keys(catalog).map(slug=>'<url><loc>'+origin+'/'+(slug==='index'?'':slug+'.html')+'</loc></url>').join('\n');
  fs.writeFileSync(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls+'\n</urlset>\n');
}
