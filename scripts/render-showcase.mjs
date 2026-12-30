import {enhanceLocalPage} from './upstate-concrete.mjs';
import fs from 'node:fs';
import {journalReels,reelStyle} from './facebook-reels.mjs';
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

#main .cp-page:has(.service-portfolio) .cp-hero{display:none}
#main .service-portfolio .eg-showcase{display:block;margin:0 auto 44px;max-width:1180px}
#main .service-portfolio .eg-social{display:none}
#main .service-portfolio .eg-compare{width:100%;height:clamp(320px,53vw,630px);aspect-ratio:auto}
.ebc-lead{text-align:center;margin:0 0 18px}.ebc-lead h1{font-size:clamp(32px,5vw,62px);line-height:1.05;letter-spacing:-.05em;margin:0 0 12px}
.ebc-links{display:flex;gap:8px;overflow:auto;padding:12px 0;scrollbar-width:thin}
.ebc-links a,.ebc-est{white-space:nowrap;padding:12px 17px;border:1px solid #aaa;border-radius:32px;color:inherit;text-decoration:none;font-size:15px}.ebc-links a:hover,.ebc-est{background:#191919;color:white}.ebc-est{display:inline-block;margin:12px auto}
#main .work-photos .eg-tile{position:relative;overflow:hidden;border-radius:16px;cursor:zoom-in}
#main .work-photos .eg-tile img{width:100%;height:100%;object-fit:cover;transition:transform .7s}
#main .work-photos .eg-tile:hover img{transform:scale(1.05)}
.ebc-tag{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#000b);color:white;text-align:left;padding:56px 18px 16px;font:500 16px/1.3 system-ui;z-index:3}
#main .service-portfolio .work-group h4{position:sticky;top:72px;background:white;color:#191919;padding:14px 4px;z-index:4}
#main .service-portfolio .work-group h4 a{float:right;font-size:18px;padding:3px 12px;color:inherit}
.ebc-view{background:#111;color:white;border:0;padding:0;width:100vw;max-width:none;height:100dvh;max-height:none;margin:0}.ebc-view[open]{display:flex;flex-direction:column;align-items:center;justify-content:center}.ebc-view img{width:100%;height:72dvh;object-fit:contain;touch-action:pan-y}.ebc-view button{font:24px system-ui;border:1px solid #888;border-radius:50%;width:48px;height:48px;background:#222;color:white;margin:8px;cursor:pointer}.ebc-view div{text-align:center;padding:8px}
@media(prefers-reduced-motion:no-preference){@keyframes ebcReveal{from{opacity:.4;transform:translateY(22px)}to{opacity:1;transform:none}}.ebc-in{animation:ebcReveal .6s both}}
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
   const stories=[[0,"Entrada California Style en Anderson","Anderson driveway",["./assets/media/california-recent/anderson.webp"]],[6,"Instalación de pasto en patio","Backyard sod",["./assets/images/journal-20261101/sod-2.webp","./assets/images/journal-20261101/sod-1.webp","./assets/images/journal-20261101/sod-3.webp"]],[3,"Acceso de concreto junto a la casa","Concrete walkway",["./assets/images/journal-20261101/walkway-1.webp","./assets/images/journal-20261101/walkway-2.webp","./assets/images/journal-20261101/walkway-3.webp"]],[5,"Muro curvo de bloques con iluminación","Curved wall with lighting",["./assets/images/retaining-walls-20261006/curved-block-wall-wide-1440.webp","./assets/images/retaining-walls-20261006/block-wall-lighting-1440.webp","./assets/images/retaining-walls-20261006/curved-wall-detail.webp"]],[0,"Entrada de concreto","Concrete driveway",["./assets/images/journal-20261101/driveway-3.webp","./assets/images/journal-20261101/driveway-1.webp","./assets/images/journal-20261101/driveway-2.webp"]],[7,"Soldadura en sitio","Field welding",["./assets/images/journal-20261101/welding-1.webp","./assets/images/journal-20261101/welding-2.webp","./assets/images/journal-20261101/welding-3.webp"]],[2,"Ampliación de patio de concreto","Patio extension",["./assets/images/projects-20261012/patio-extension-1.webp","./assets/images/projects-20261012/patio-extension-2.webp","./assets/images/projects-20261012/patio-extension-3.webp"]],[0,"Acceso curvo en casa de ladrillo","Curved driveway at a brick home",["./assets/images/project-stories/01-acceso-ladrillo/resultado-09.webp","./assets/images/project-stories/01-acceso-ladrillo/antes-01.webp","./assets/images/project-stories/01-acceso-ladrillo/antes-02.webp","./assets/images/project-stories/01-acceso-ladrillo/antes-03.webp","./assets/images/project-stories/01-acceso-ladrillo/antes-04.webp","./assets/images/project-stories/01-acceso-ladrillo/resultado-10.webp","./assets/images/project-stories/01-acceso-ladrillo/resultado-11.webp","./assets/images/project-stories/01-acceso-ladrillo/resultado-12.webp"]],[2,"Ampliación alrededor del patio","Patio expansion",["./assets/images/project-stories/02-patio-gris/resultado-07.webp","./assets/images/project-stories/02-patio-gris/antes-01.webp","./assets/images/project-stories/02-patio-gris/antes-02.webp","./assets/images/project-stories/02-patio-gris/resultado-08.webp","./assets/images/project-stories/02-patio-gris/resultado-09.webp","./assets/images/project-stories/02-patio-gris/resultado-10.webp"]],[2,"Patio California Style con juntas en diamante","Diamond joint patio",["./assets/images/project-stories/03-patio-diamante/resultado-07.webp","./assets/images/project-stories/03-patio-diamante/antes-01.webp","./assets/images/project-stories/03-patio-diamante/resultado-08.webp","./assets/images/project-stories/03-patio-diamante/resultado-09.webp","./assets/images/project-stories/03-patio-diamante/resultado-10.webp","./assets/images/project-stories/03-patio-diamante/resultado-11.webp","./assets/images/project-stories/03-patio-diamante/resultado-12.webp"]],[0,"Entrada curva California Style","California Style driveway",["./assets/images/project-stories/04-acceso-california/resultado-07.webp","./assets/images/project-stories/04-acceso-california/antes-01.webp","./assets/images/project-stories/04-acceso-california/antes-02.webp","./assets/images/project-stories/04-acceso-california/antes-03.webp","./assets/images/project-stories/04-acceso-california/resultado-08.webp","./assets/images/project-stories/04-acceso-california/resultado-09.webp","./assets/images/project-stories/04-acceso-california/resultado-10.webp"]],[5,"Un nuevo acabado junto a la piscina","Poolside wall",["./assets/images/project-stories/05-muro-piscina/resultado-03.webp","./assets/images/project-stories/05-muro-piscina/antes-01.webp","./assets/images/project-stories/05-muro-piscina/resultado-04.webp"]],[0,"Una entrada completamente renovada","Driveway replacement",["./assets/images/project-stories/06-driveway-arboles/resultado-05.webp","./assets/images/project-stories/06-driveway-arboles/proceso-01.webp","./assets/images/project-stories/06-driveway-arboles/resultado-06.webp"]],[4,"Del terreno preparado a una nueva losa","Outdoor slab",["./assets/images/project-stories/07-losa-exterior/resultado-03.webp","./assets/images/project-stories/07-losa-exterior/proceso-01.webp"]],[2,"Más espacio para disfrutar el patio","Side patio",["./assets/images/project-stories/08-patio-lateral/resultado-03.webp","./assets/images/project-stories/08-patio-lateral/antes-01.webp","./assets/images/project-stories/08-patio-lateral/resultado-04.webp"]],[3,"Banqueta frontal y recorrido lateral","Front and side walks",["./assets/images/project-stories/09-banqueta-lateral/resultado-02.webp","./assets/images/project-stories/09-banqueta-lateral/resultado-03.webp","./assets/images/project-stories/09-banqueta-lateral/resultado-04.webp","./assets/images/project-stories/09-banqueta-lateral/resultado-05.webp"]],[0,"Ampliación de acceso residencial","Driveway expansion",["./assets/images/project-stories/10-ampliacion-acceso/resultado-02.webp","./assets/images/project-stories/10-ampliacion-acceso/resultado-03.webp"]],[0,"Franjas laterales de driveway","Driveway borders",["./assets/images/project-stories/11-franjas-acceso/resultado-02.webp","./assets/images/project-stories/11-franjas-acceso/resultado-03.webp"]],[3,"Banqueta y escalones de concreto","Walkway and steps",["./assets/images/project-stories/12-banqueta-escalones/resultado-02.webp","./assets/images/project-stories/12-banqueta-escalones/resultado-03.webp"]],[3,"Acceso y conexión junto a la vivienda","House connection",["./assets/images/project-stories/13-conexion-vivienda/resultado-02.webp","./assets/images/project-stories/13-conexion-vivienda/resultado-03.webp","./assets/images/project-stories/13-conexion-vivienda/resultado-04.webp","./assets/images/project-stories/13-conexion-vivienda/resultado-05.webp","./assets/images/project-stories/13-conexion-vivienda/resultado-06.webp","./assets/images/project-stories/13-conexion-vivienda/resultado-07.webp"]],[2,"Concreto estampado junto al porche","Stamped concrete",["./assets/images/project-stories/14-estampado/resultado-03.webp","./assets/images/project-stories/14-estampado/proceso-01.webp","./assets/images/project-stories/14-estampado/resultado-04.webp","./assets/images/project-stories/14-estampado/resultado-05.webp"]],[0,"Acceso amplio junto a la residencia","Wide driveway",["./assets/images/project-stories/15-acceso-amplio/resultado-02.webp"]],[0,"Driveway curvo en pendiente","Sloped driveway",["./assets/images/project-stories/16-acceso-pendiente/resultado-02.webp"]],[6,"Nivelación y colocación de pasto","Grading and sod",["./assets/images/project-stories/17-pasto/resultado-05.webp","./assets/images/project-stories/17-pasto/antes-01.webp","./assets/images/project-stories/17-pasto/proceso-02.webp","./assets/images/project-stories/17-pasto/proceso-03.webp","./assets/images/project-stories/17-pasto/resultado-06.webp","./assets/images/project-stories/17-pasto/resultado-07.webp"]],[4,"Losa rectangular exterior","Rectangular slab",["./assets/images/project-stories/18-losa-rectangular/resultado-02.webp"]],[0,"Renovación del acceso al garaje","Garage driveway",["./assets/images/project-stories/19-acceso-garaje/resultado-02.webp","./assets/images/project-stories/19-acceso-garaje/resultado-03.webp","./assets/images/project-stories/19-acceso-garaje/resultado-04.webp"]],[3,"Reparación de acceso peatonal","Walkway repair",["./assets/images/project-stories/20-acceso-peatonal/resultado-02.webp"]],[1,"Porches y conexiones","Porches and connections",["./assets/images/journal-20261124/porch-demolition.webp","./assets/images/california-recent/porch.webp","./assets/images/journal-20261117/deck-connection-finished.webp","media/field-notes/finished-porch-railings.webp"]],[7,"Soldadura en taller","Workshop welding",["./assets/images/welding-20261006/workshop-welding-941.webp","media/field-notes/welding-day-night.webp"]],[2,"Colado de concreto","Concrete pour",["./assets/images/journal-20261126/concrete-pour.webp","./assets/images/journal-20261108/concrete-finished-1.webp"]]];
   const lead=document.createElement('div');lead.className='ebc-lead';
   lead.innerHTML='<h1>'+(es?'Antes y después':'Before &amp; after')+'</h1>'+(es?'Mueve la línea para ver el cambio':'Drag the line to see the difference')+'<br><a class="ebc-est" href="./contact.html?interest=projects#estimate-form">'+(es?'Pide un estimado gratis':'Get a free estimate')+'</a>';
   gallery.querySelector('.eg-showcase').before(lead);
   const bar=document.createElement('nav');bar.className='ebc-links';bar.id='ebc-services';bar.style.scrollMarginTop='110px';heading.after(bar);
   const view=document.createElement('dialog');view.className='ebc-view';view.innerHTML='<img alt=""><div></div><section style="display:flex;position:static;background:none;padding:0"><button>←</button><button>×</button><button>→</button></section>';gallery.append(view);
   const pic=view.querySelector('img'),buttons=view.querySelectorAll('button');let current=0,start=null,items=[];
   function display(n){current=(n+items.length)%items.length;const tile=items[current];pic.src=tile.querySelector('img').src;pic.alt=tile.getAttribute('aria-label');view.querySelector('div').textContent=pic.alt+' · '+(current+1)+' / '+items.length;}
   buttons.forEach((b,i)=>{b.type='button';b.setAttribute('aria-label',(es?['Anterior','Cerrar','Siguiente']:['Previous','Close','Next'])[i]);b.onclick=()=>i===1?view.close():display(current+i-1)});
   view.onkeydown=e=>{if(e.key==='ArrowRight')display(current+1);if(e.key==='ArrowLeft')display(current-1)};
   pic.ontouchstart=e=>start=e.touches[0].clientX;pic.ontouchend=e=>{const d=e.changedTouches[0].clientX-start;if(Math.abs(d)>45)display(current+(d<0?1:-1))};
   function populate(){
     const groups=gallery.querySelectorAll('.work-group');if(groups.length<8)return;ready.disconnect();
     const seen=new Set(),io='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('ebc-in');io.unobserve(e.target)}})):null;
     groups.forEach((group,i)=>{
       const title=group.querySelector('h4'),list=group.querySelector('.work-photos'),link=document.createElement('a');group.id='service-'+i;link.href='#'+group.id;link.textContent=title.textContent;bar.append(link);
       const more=document.createElement('a');more.href='#ebc-services';more.textContent='↑';more.setAttribute('aria-label',es?'Servicios':'Services');title.append(more);
       const old=Array.from(list.children);list.replaceChildren();
       function add(tile){const image=tile.querySelector('img'),key=image.src;if(seen.has(key))return;seen.add(key);const tag=document.createElement('span');tag.className='ebc-tag';tag.textContent=tile.getAttribute('aria-label');tile.append(tag);list.append(tile);items.push(tile);io?.observe(tile)}
       stories.filter(row=>row[0]===i).sort((a,b)=>b[3].length-a[3].length).forEach(row=>row[3].forEach((src,j)=>{const tile=document.createElement('button'),image=new Image();tile.type='button';tile.className='eg-tile';tile.setAttribute('aria-label',row[es?1:2]+(row[3].length>1?' · '+(j+1)+'/'+row[3].length:''));image.loading='lazy';image.decoding='async';image.alt='';image.src=src;tile.append(image);add(tile)}));old.forEach(add);
     });
     heading.textContent=items.length+(es?' fotos por servicio':' photos by service');
     gallery.addEventListener('click',e=>{const tile=e.target.closest('.eg-tile');if(!tile)return;e.stopImmediatePropagation();display(items.indexOf(tile));view.showModal()},true);
   }
   const ready=new MutationObserver(populate);ready.observe(gallery,{childList:true,subtree:true});populate();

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
  const reels=journalReels(path.join(output,'news.html'));
  const oldHome=fs.readFileSync(path.join(output,'index.html'),'utf8');
  const organization=oldHome.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/)?.[0]||'';
  const verification=oldHome.match(/<meta name="google-site-verification"[^>]+>/)?.[0]||'';
  const stylesheet=styles.map(file=>'<link rel="stylesheet" href="'+versioned[file]+'">').join('');
  function pageHtml(slug, page) {
    const updates=(slug==='news'||slug==='projects') ? reels : '';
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
${stylesheet}${updates?reelStyle:""}${home?'<link rel="stylesheet" href="./assets/reference-motion.css?v=portfolio-1">'+portfolioAndOffer:slug==='projects'?'<link rel="stylesheet" href="./assets/reference-motion.css?v=portfolio-1">'+projectIntro+portfolioAndOffer:''}${javascript}<noscript><style>.ec-estimate-form,.quick-contact,.cinema-back-controls{display:none}.ebs-reveal{opacity:1;transform:none}.basic-links{display:flex;flex-wrap:wrap;gap:1rem;padding:1rem}.site-top{position:static;background:#171717}</style></noscript></head>
<body><a class="shell-skip" href="#main">Skip to content</a><header class="site-top"><div class="site-nav"><a href="./index.html" aria-label="EBC Construction" class="ebc-lockup"><span class="ebc-mark"></span><span class="ebc-wordmark">EBC<small>Construction LLC</small></span></a><nav class="nav-wide" aria-label="Main navigation">${nav}</nav></div><noscript><nav class="basic-links">${nav}</nav></noscript></header>
<main id="main" tabindex="-1">${body}</main>${updates}<div class="footer-host"><footer class="basic-links"><a href="tel:+18644502954">Edgar · (864) 450-2954</a> · <a href="sms:+18644502954">Text Edgar</a> · <a href="./contact.html">Free estimate</a></footer></div><aside class="quick-contact"></aside></body></html>`;
  }
  for (const [slug, page] of Object.entries(catalog)) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid page name '+slug);
    fs.writeFileSync(path.join(output,slug+'.html'),enhanceLocalPage(slug, pageHtml(slug,page)) + (slug === 'index' || slug === 'projects' ? '\n' : ''));
  }
  // Keep older shared homepage links, including their query strings and fragments.
  for (const alias of ['signature','legacy']) {
    fs.writeFileSync(path.join(output,alias+'.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>EBC Construction LLC</title><link rel="canonical" href="'+origin+'/"><script>location.replace("./index.html"+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=./index.html"></head><body><a href="./index.html">EBC Construction LLC</a></body></html>');
  }
  // Only project stories with one inline video. Other pages reuse these clips in galleries.
  function videoEntry(page) {
    if (page.kind !== 'story' || page.videos?.length !== 1) return '';
    const [video] = page.videos;
    if (!video.src || !video.poster || !video.title?.[0] || !page.intro?.[0]) return '';
    return '<video:video>' +
      '<video:thumbnail_loc>'+escape(new URL(video.poster, origin).href)+'</video:thumbnail_loc>' +
      '<video:title>'+escape(video.title[0])+'</video:title>' +
      '<video:description>'+escape(page.intro[0])+'</video:description>' +
      '<video:content_loc>'+escape(new URL(video.src, origin).href)+'</video:content_loc>' +
      '</video:video>';
  }
  const urls=Object.entries(catalog).map(([slug,page])=>'<url><loc>'+origin+'/'+(slug==='index'?'':slug+'.html')+'</loc>'+videoEntry(page)+'</url>').join('\n');
  fs.writeFileSync(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">\n'+urls+'\n</urlset>\n');
}
