/* Page content is supplied by the EBC catalog. All links use the same site router. */
(() => {
  'use strict';

  const labels = {
    directory: ['Directory', 'Directorio'],
    service: ['Services', 'Servicios'],
    state: ['States', 'Estados'],
    county: ['Counties', 'Condados'],
    city: ['Cities', 'Ciudades'],
    project: ['Projects', 'Proyectos'],
    album: ['Project galleries', 'Galerías de obras'],
    story: ['From the job site', 'Desde la obra'],
    info: ['EBC Construction', 'EBC Construction']
  };
  const stageNames = {
    before:['Before','Antes'],
    progress:['During construction','Durante la obra'],
    after:['Finished work','Trabajo terminado']
  };
  const translate = (value, es) => Array.isArray(value) ? String((es && value[1]) || value[0] || '') : String(value ?? '');
  const text = (en, sp, es) => es ? sp : en;
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const catalog = () => window.EBCPageCatalog?.pages || {};
  const pageLink = slug => escape(window.ebcPageHref(slug));
  const homeLink = anchor => escape(window.ebcHomeHref(anchor));
  const localPhoto = file => window.ebcPhoto ? window.ebcPhoto(file) : './photos/'+file;
  const pageTitle = (page,es) => translate(page.title,es);
  const source = image => typeof image === 'string' ? image : image?.src || '';
  const cover = page => source(page.cover) || source(page.photos?.[0]) || localPhoto('hero-patio.webp');
  const titleCaseFree = (s) => String(s).replace(/[.\s]+$/,'').trim();
  const chevron = '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg>';
  const cleanPhotos = photos => {
    const seen = new Set();
    return (photos || []).filter(photo => {
      const url=source(photo);
      if(!url || seen.has(url)) return false;
      seen.add(url);
      return true;
    });
  };

  function breadcrumbs(page, es) {
    let ancestors = [];
    if(page.kind === 'county' || page.kind === 'city') ancestors = ['service-areas', window.EBCAreaStates?.[page.state]?.slug];
    else if(page.kind === 'state') ancestors = ['service-areas'];
    else if(page.kind === 'story') ancestors = ['news'];
    else if(page.kind === 'album') ancestors = ['project-stories'];
    else if(page.kind === 'project') ancestors = ['projects'];
    else if(page.kind === 'service') ancestors = ['services'];
    else if(['project-stories','films'].includes(page.slug)) ancestors = ['projects'];
    const known = ancestors.map(slug=>catalog()[slug]).filter(item=>item && item.slug!==page.slug);
    return '<nav class="cp-crumbs" aria-label="'+text('Breadcrumb','Ruta de navegación',es)+'"><a href="'+homeLink('home')+'">'+text('Home','Inicio',es)+'</a>'+
      known.map(item=>'<span aria-hidden="true">/</span><a href="'+pageLink(item.slug)+'">'+escape(titleCaseFree(pageTitle(item,es)))+'</a>').join('')+'</nav>';
  }

  function catalogLinks(page, es) {
    if (page.slug === 'service-areas') return '';
    const selected = [...new Set(page.related || [])].map(slug=>catalog()[slug]).filter(item=>item && item.slug!==page.slug);
    if(!selected.length) return '';
    const heading = (en,sp)=>text(en,sp,es);
    const directories = {
      'services': heading('Explore our services','Explora nuestros servicios'),
      'projects': heading('Explore the projects','Explora las obras'),
      'project-stories': heading('Project galleries','Galerías de obras'),
      'news': heading('From the job site','Desde la obra')
    };
    let title = directories[page.slug] || (page.kind==='state' ? (selected.some(item=>item.kind==='city') ? heading('Counties and cities','Condados y ciudades') : heading('Regional project pages','Páginas de la región')) : heading('Explore more','Sigue explorando'));
    const groups = new Map();
    for(const item of selected) {
      const key = item.kind;
      if(!groups.has(key)) groups.set(key,[]);
      groups.get(key).push(item);
    }
    const fullDirectory = page.kind==='directory' || page.kind==='state';
    let cards = '';
    for (const [kind,items] of groups) {
      const hasImages = ['service','project','story','album','state'].includes(kind);
      const groupsLabel = groups.size>1 ? '<h3 class="cp-subheading">'+escape(translate(labels[kind] || labels.info,es))+'</h3>' : '';
      const itemsMarkup = items.map(item=>{
        const display = escape(titleCaseFree(pageTitle(item,es)));
        if(!hasImages) return '<a class="cp-rowlink" href="'+pageLink(item.slug)+'">'+display+chevron+'</a>';
        return '<a class="cp-card" href="'+pageLink(item.slug)+'"><span class="cp-card-image"><img loading="lazy" decoding="async" width="440" height="330" src="'+escape(cover(item))+'" alt=""></span><span class="cp-card-title">'+display+'</span></a>';
      }).join('');
      cards += groupsLabel+'<div class="'+(hasImages?'cp-cards':'cp-rowlinks')+'">'+itemsMarkup+'</div>';
    }
    return '<section class="cp-section cp-directory'+(fullDirectory?' cp-directory-main':'')+'" id="cp-directory"><div class="cp-width"><header class="cp-heading"><h2>'+title+'</h2></header>'+cards+'</div></section>';
  }

  function narrative(page, es) {
    const sections = (page.sections || []).map(section=>({
      title:titleCaseFree(translate(section.title,es)), body:translate(section.text,es).trim()
    })).filter(section=>section.body && section.body!==translate(page.intro,es).trim());
    if(!sections.length) return '';
    const content = sections.map(section=>{
      const paragraphs=section.body.split(/\n\s*\n/).map(paragraph=>'<p>'+escape(paragraph)+'</p>').join('');
      return '<section class="cp-reading">'+(section.title?'<h2>'+escape(section.title)+'</h2>':'')+'<div>'+paragraphs+'</div></section>';
    }).join('');
    return '<div class="cp-narrative"><div class="cp-width">'+content+'</div></div>';
  }

  function comparison(page, es) {
    const before=page.comparison?.before, after=page.comparison?.after;
    if(!source(before) || !source(after) || source(before)===source(after)) return '';
    const opt = (en,sp)=>text(en,sp,es);
    return `<section class="cp-section cp-before-after" id="cp-comparison"><div class="cp-width"><header class="cp-heading"><h2>${opt('Before and after','Antes y después')}</h2></header>
      <figure class="cp-compare"><img loading="lazy" width="1080" height="760" src="${escape(source(after))}" alt="${escape(translate(after.alt,es) || opt('Finished work','Obra terminada'))}">
      <img class="cp-before-photo" loading="lazy" width="1080" height="760" src="${escape(source(before))}" alt="${escape(translate(before.alt,es) || opt('Before construction','Antes de la obra'))}">
      <div class="cp-compare-tags" aria-hidden="true"><span>${opt('Before','Antes')}</span><span>${opt('After','Después')}</span></div>
      <div class="cp-compare-handle" aria-hidden="true"><span>‹ ›</span></div>
      <input data-cp-slider type="range" value="50" min="0" max="100" aria-label="${opt('Drag to compare before and after','Desliza para comparar el antes y el después')}"></figure></div></section>`;
  }

  function gallery(page, es) {
    let photos = cleanPhotos(page.photos);
    if(!photos.length) return '';
    const opt=(en,sp)=>text(en,sp,es);
    const stageOrder = Object.keys(stageNames);
    if(page.comparison || ['project','album','story'].includes(page.kind)) {
      const rank = photo=>{const rank=stageOrder.indexOf(photo.stage);return rank<0?stageOrder.length:rank};
      photos = photos.slice().sort((a,b)=>rank(a)-rank(b));
    }
    const isLocalArea = ['county','state','city'].includes(page.kind);
    const heading = isLocalArea ? opt('From the EBC portfolio','Del portafolio de EBC') :
      ['project','album','story'].includes(page.kind) ? opt('Project gallery','Galería del proyecto') : opt('Our work in photos','Nuestras obras en fotos');
    const cards = photos.map((photo,i)=>{
      const caption=translate(photo.alt,es), stage=translate(stageNames[photo.stage],es);
      const alt = caption || pageTitle(page,es);
      return `<button type="button" class="cp-photo" data-cp-image="${i}" data-cp-caption="${escape(caption || stage || pageTitle(page,es))}" aria-label="${escape(opt('Enlarge photo','Ampliar foto')+' '+(i+1)+' · '+alt)}">
        <span><img loading="lazy" decoding="async" width="600" height="470" src="${escape(source(photo))}" alt="${escape(alt)}"></span>
        ${stage?'<small>'+escape(stage)+'</small>':''}</button>`;
    }).join('');
    return `<section id="cp-gallery" class="cp-section cp-gallery"><div class="cp-width"><header class="cp-heading"><h2>${heading}</h2></header><div class="cp-thumbs">${cards}</div></div></section>
      <dialog class="cp-viewer" aria-label="${escape(heading)}"><div class="cp-view-shell"><div class="cp-view-top"><span data-cp-count></span><button type="button" data-cp-close aria-label="${opt('Close photo','Cerrar foto')}">×</button></div>
      <div class="cp-view-stage"><img data-cp-large alt=""></div><div class="cp-view-bottom"><button type="button" data-cp-dir="-1" aria-label="${opt('Previous photo','Foto anterior')}">${chevron}</button>
      <span aria-live="polite" data-cp-legend></span><button type="button" data-cp-dir="1" aria-label="${opt('Next photo','Foto siguiente')}">${chevron}</button></div></div></dialog>`;
  }

  function filmSection(page,es) {
    if(page.slug==='films') return window.EBCCinema.library(es);
    const curated = window.EBCCinema?.page?.(page.slug,page,es);
    if(curated) return curated;
    if(!page.videos?.length) return '';
    const cards = page.videos.filter(video=>video.src).map(video=>{
      const name=translate(video.title,es);
      return '<figure><video controls playsinline preload="none" aria-label="'+escape(name)+'"'+(video.poster?' poster="'+escape(source(video.poster))+'"':'')+' src="'+escape(video.src)+'"></video><figcaption>'+escape(name)+'</figcaption></figure>';
    }).join('');
    if(!cards) return '';
    return '<section id="cp-films" class="cp-section cp-film-gallery"><div class="cp-width"><header class="cp-heading"><h2>'+text('From the job site','Desde la obra',es)+'</h2></header><div class="cp-film-grid">'+cards+'</div></div></section>';
  }

  function originalPosts(page, es) {
    const posts = (page.externalVideos || []).filter(post=>{
      try {
        const url=new URL(post.url);
        return url.protocol==='https:' && (url.hostname==='facebook.com' || url.hostname.endsWith('.facebook.com') || url.hostname==='fb.watch');
      } catch { return false; }
    });
    if(!posts.length)return '';
    const list=posts.map(post=>'<a class="cp-rowlink" href="'+escape(post.url)+'" target="_blank" rel="noopener noreferrer">'+escape(translate(post.title,es) || text('Watch the original video on Facebook','Ver el video original en Facebook',es))+chevron+'</a>').join('');
    return '<section class="cp-section cp-originals"><div class="cp-width"><header class="cp-heading"><h2>'+text('Original Facebook videos','Videos originales en Facebook',es)+'</h2></header><div class="cp-rowlinks">'+list+'</div></div></section>';
  }

  function render(slug, es, locationData) {
    const page=catalog()[slug];
    if(!page) return '<section class="cp-section cp-missing"><h1>'+text('Page unavailable','Página no disponible',es)+'</h1><a href="'+homeLink('home')+'">'+text('Return home','Volver al inicio',es)+'</a></section>';
    const heading=titleCaseFree(pageTitle(page,es));
    const isHub=page.kind==='directory'||page.kind==='state';
    const specificFilm=slug==='california-style' && window.EBCCinema?.background?.(es);
    const media='<img class="cp-cover" fetchpriority="high" src="'+escape(cover(page))+'" width="1600" height="1000" alt="">';
    const intro=translate(page.intro,es);
    const contact=slug==='contact';
    const target=contact?'#estimate-form':window.EBCLayout.estimateHref(page);
    const films=contact?'':filmSection(page,es);
    const geographic = slug === 'service-areas' || page.kind === 'state';
    const actionLabel = geographic ? text('Find your location','Busca tu ubicación',es) :
      page.availabilityByRequest ? text('Check availability','Consultar disponibilidad',es) : text('Get a free estimate','Pide un estimado gratis',es);
    const action='<a class="cp-button-primary" href="'+(geographic ? '#area-finder' : target)+'">'+actionLabel+'</a>';
    const second = geographic ? '<a class="cp-button-outline" href="'+target+'">'+text('Ask about a project','Consultar una obra',es)+'</a>' :
      isHub&&page.related?.length ? '<a class="cp-button-outline" href="#cp-directory">'+text('Explore','Explorar',es)+'</a>' :
      films ? '<a class="cp-button-outline" href="#cp-video-section">'+text('Watch the work','Ver los videos',es)+'</a>' : page.photos?.length ? '<a class="cp-button-outline" href="#cp-gallery">'+text('View photos','Ver fotos',es)+'</a>' : '';
    const related=catalogLinks(page,es);
    const hero='<header class="cp-hero'+(specificFilm?' cp-hero-with-film':'')+'">'+media+(specificFilm||'')+'<div class="cp-hero-shade"></div><div class="cp-hero-content"><div class="cp-width">'+breadcrumbs(page,es)+'<h1>'+escape(heading)+'</h1>'+
      (intro?'<p>'+escape(intro)+'</p>':'')+'<div class="cp-actions">'+action+second+'</div></div></div></header>';
    let specialized='';
    if(slug==='service-areas') specialized=window.EBCAreaDirectory?.hub(es)||'';
    else if(page.kind==='state') specialized=window.EBCAreaDirectory?.stateFinder(page,es,locationData)||'';
    else if(contact) specialized=window.EBCContact?.html(es)||'';
    else if(slug==='reviews') specialized=window.EBCSections?.testimonials(es)||'';
    else if(slug==='about') specialized=window.EBCSections?.team(es)||'';
    const projectNav = slug==='projects' ? '<nav class="cp-project-nav" aria-label="'+text('Project navigation','Navegación de proyectos',es)+'"><a href="'+homeLink('compare')+'">'+text('Compare before and after','Comparar antes y después',es)+'</a><a href="'+homeLink('featured-projects')+'">'+text('View featured projects','Ver proyectos destacados',es)+'</a><a href="'+pageLink('films')+'#cp-video-section">'+text('Watch project films','Ver videos de obra',es)+'</a></nav>' : '';
    const content = contact ? specialized : projectNav+specialized+(isHub?related:'')+comparison(page,es)+(films?'<div id="cp-video-section">'+films+'</div>':'')+originalPosts(page,es)+narrative(page,es)+gallery(page,es)+(!isHub?related:'');
    return '<article class="cp-page" data-cp-page="'+escape(slug)+'">'+hero+content+'</article>';
  }

  function directory(es) {
    const cards=[
      ['services','Services','Servicios'],
      ['service-areas','Cities and counties','Ciudades y condados'],
      ['project-stories','Project galleries','Galerías de obras'],
      ['news','From the job site','Desde la obra']
    ].filter(([slug])=>catalog()[slug]);
    if(!cards.length)return '';
    return '<section class="cp-section cp-home-directory" id="site-directory"><div class="cp-width"><header class="cp-heading"><h2>'+text('Explore EBC','Explora EBC',es)+'</h2></header><div class="cp-entry-grid">'+
      cards.map(([slug,en,sp])=>'<a class="cp-card" href="'+pageLink(slug)+'"><span class="cp-card-image"><img loading="lazy" width="450" height="340" src="'+escape(cover(catalog()[slug]))+'" alt=""></span><span class="cp-card-title">'+text(en,sp,es)+'</span></a>').join('')+'</div></div></section>';
  }

  function mount(root, es) {
    const page=root.matches?.('.cp-page')?root:root.querySelector('.cp-page');
    if(!page || page.dataset.cpMounted) return;
    page.dataset.cpMounted='true';
    window.EBCAreaDirectory?.mount(page, es);
    const slider=page.querySelector('[data-cp-slider]');
    if(slider) slider.oninput=()=>window.EBCLayout.updateComparison(slider);
    const dialog=page.querySelector('.cp-viewer');
    if(!dialog)return;
    const photos=Array.from(page.querySelectorAll('[data-cp-image]'));
    const image=dialog.querySelector('[data-cp-large]');
    const caption=dialog.querySelector('[data-cp-legend]');
    const count=dialog.querySelector('[data-cp-count]');
    const close=dialog.querySelector('[data-cp-close]');
    let index=0, opener, start;
    function show(i) {
      index=(i+photos.length)%photos.length;
      const item=photos[index],thumb=item.querySelector('img');
      image.src=thumb.getAttribute('src');
      image.alt=thumb.alt;
      caption.textContent=item.dataset.cpCaption;
      count.textContent=(index+1)+' / '+photos.length;
    }
    function dismiss() {
      if(typeof dialog.close==='function')dialog.close();
      else {dialog.removeAttribute('open');opener?.focus({preventScroll:true})}
    }
    dialog.querySelectorAll('[data-cp-dir]').forEach(btn=>{
      btn.hidden=photos.length<2;
      btn.onclick=()=>show(index+Number(btn.dataset.cpDir));
    });
    page.querySelector('.cp-thumbs').addEventListener('click',event=>{
      const button=event.target.closest('[data-cp-image]');
      if(!button)return;
      opener=button;show(Number(button.dataset.cpImage));
      if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
      close.focus({preventScroll:true});
    });
    dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
    close.onclick=dismiss;
    dialog.addEventListener('click',event=>{if(event.target===dialog || event.target.classList.contains('cp-view-stage'))dismiss()});
    dialog.addEventListener('keydown',event=>{
      if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();show(index+(event.key==='ArrowLeft'?-1:1))}
      if(event.key==='Escape'&&typeof dialog.close!=='function'){event.preventDefault();dismiss()}
    });
    dialog.addEventListener('touchstart',event=>{
      if(event.touches.length===1) start=[event.touches[0].clientX,event.touches[0].clientY];else start=null;
    },{passive:true});
    dialog.addEventListener('touchend',event=>{
      if(!start)return;
      const dx=event.changedTouches[0].clientX-start[0],dy=event.changedTouches[0].clientY-start[1];
      start=null;
      if(Math.abs(dx)>52&&Math.abs(dx)>1.5*Math.abs(dy))show(index+(dx<0?1:-1));
    },{passive:true});
    dialog.addEventListener('touchcancel',()=>{start=null},{passive:true});
  }

  window.EBCPages={render,mount,directory};
})();
