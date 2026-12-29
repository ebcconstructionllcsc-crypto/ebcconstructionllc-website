import fs from 'node:fs';
import {readStories} from './sync-project-gallery.mjs';
const html = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const bi = (en,es) => '<span lang="en">'+html(en)+'</span><span lang="es">'+html(es)+'</span>';

export function journalReels(source) {
  const stories=readStories(fs.readFileSync(source,'utf8')).filter(s=>s.facebookReel);
  if(!stories.length)return '';
  const cards=stories.map(story=>{
    const {src,poster}=story.media[0];
    if(!/^https:\/\/www\.facebook\.com\/reel\/\d+\/$/.test(src) || poster!==story.cover)throw Error('Invalid journal reel '+story.id);
    const title=bi(story.title.en,story.title.es);
    const message=bi(story.description.en,story.description.es);
    const [en,es]=[story.facebookReel.en,story.facebookReel.es];
    return '<article class="ebr-card" id="'+html(story.id)+'">'+
      '<a target="_blank" rel="noopener noreferrer" href="'+html(src)+'"><div class="ebr-cover">'+
      '<img loading="lazy" decoding="async" width="540" height="960" alt="" src="./'+html(poster)+'">'+
      '<span class="ebr-play"><span aria-hidden="true">▶</span> '+bi('Watch on Facebook','Ver en Facebook')+' ↗</span></div>'+
      '<h3>'+title+'</h3></a><p class="ebr-message">'+message+'</p>'+
      '<details><summary>'+bi('View full post','Ver publicación completa')+'</summary><p class="ebr-post">'+bi(en,es)+'</p></details></article>';
  }).join('\n');
  return `<section id="from-facebook" aria-labelledby="ebr-title">
    <div class="ebr-heading"><h2 id="ebr-title">${bi('Latest from our crew','Lo último de nuestro equipo')}</h2>
    <time datetime="2026-12-29">${bi('December 29, 2026','29 de diciembre de 2026')}</time></div>
    <div class="ebr-grid">${cards}</div>
    <p class="ebr-note">${bi('Website promo code EBC500 · Offer through January 15, 2027','Código para la web EBC500 · Promoción hasta el 15 de enero de 2027')}</p>
  </section>
  <script>
  (function(){
    const block=document.getElementById('from-facebook'), main=document.getElementById('main');
    function place(){
      const where=main.querySelector('[data-cp-page="projects"] .eg-showcase') || main.querySelector('[data-cp-page="news"] .cp-hero');
      if(where && where.nextElementSibling!==block)where.after(block);
      if(!block.isConnected)main.after(block);
    }
    new MutationObserver(place).observe(main,{childList:true,subtree:true});
    document.addEventListener('DOMContentLoaded',function(){
      place();
      const slug=new URLSearchParams(location.search).get('project');
      const match=[...block.querySelectorAll('.ebr-card')].find(card=>card.id===slug);
      if(match) { match.querySelector('details').open=true; requestAnimationFrame(()=>match.scrollIntoView()); }
    });
  })();
  </script>`;
}
export const reelStyle=`<style>
#main #from-facebook, #from-facebook{width:min(94%,1180px);margin:clamp(36px,6vw,80px) auto;color:#181815;text-align:left;font-family:inherit;scroll-margin-top:100px}
html[lang="es"] #from-facebook [lang="en"],html:not([lang="es"]) #from-facebook [lang="es"]{display:none}
#from-facebook .ebr-heading{display:flex;align-items:baseline;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:22px}
#from-facebook h2{font-size:clamp(1.8rem,3.5vw,3.1rem);font-weight:600;line-height:1.1;letter-spacing:-.045em;margin:0}
#from-facebook .ebr-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr));gap:clamp(20px,2.4vw,34px)}
#from-facebook .ebr-card{min-width:0;max-width:510px;scroll-margin-top:96px}
#from-facebook a{text-decoration:none;display:block;color:inherit}
#from-facebook a:focus-visible,#from-facebook summary:focus-visible{outline:3px solid #977026;outline-offset:4px}
#from-facebook .ebr-cover{position:relative;aspect-ratio:4/5;overflow:hidden;border-radius:16px;background:#232323}
#from-facebook .ebr-cover img{display:block;width:100%;height:100%;object-fit:cover}
#from-facebook .ebr-play{position:absolute;bottom:14px;left:14px;background:#111e;color:white;border-radius:30px;padding:10px 14px;font-size:.88rem;font-weight:600}
#from-facebook .ebr-play span:first-child{font-size:.75rem;color:#efc36d}
#from-facebook h3{margin:18px 0 10px;font-size:clamp(1.3rem,2vw,1.6rem);letter-spacing:-.035em;line-height:1.17}
#from-facebook p{font-size:1rem;line-height:1.50;margin:10px 0;color:#3d3c38;overflow-wrap:anywhere}
#from-facebook summary{cursor:pointer;text-decoration:underline;text-underline-offset:4px;padding:5px 0;font-size:.96rem;font-weight:600}
#from-facebook .ebr-post{white-space:pre-wrap;background:#f7f5f0;padding:18px;border-radius:10px}
#from-facebook .ebr-note,#from-facebook time{font-size:.91rem;color:#625d55}
#from-facebook .ebr-note{margin-top:24px;padding-top:16px;border-top:1px solid #dedbd6}
</style>`;
