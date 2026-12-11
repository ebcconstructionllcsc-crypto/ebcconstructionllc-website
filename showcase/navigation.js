(() => {
  const main = document.querySelector('main'), header = document.querySelector('.site-top');
  const footer = document.querySelector('.footer-host'), quick = document.querySelector('.quick-contact');
  const limitedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const icons = {
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    menu:'<path d="M3 6h18M3 12h18M3 18h18"/>', close:'<path d="m5 5 14 14M19 5 5 19"/>',
    chat:'<path d="M21 11a8.5 8.5 0 0 1-9 9 10 10 0 0 1-4-.9L3 21l1.5-5a9 9 0 1 1 16.5-5Z"/>',
    phone:'<path d="m7 3 2 5-2 2a15 15 0 0 0 7 7l2-2 5 2v3a2 2 0 0 1-2 1A20 20 0 0 1 2 5a2 2 0 0 1 2-2h3Z"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    note:'<path d="M6 3h9l3 4v14H6zM9 11h6M9 15h6"/>',pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',play:'<path fill="currentColor" d="m8 4 12 8-12 8z" stroke="none"/>'
  };
  const icon = name => '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>';
  let es=false;
  try { es=localStorage.getItem('ebc-lang')==='es'; } catch {}
  let page='';
  const t=(en,sp)=>es?sp:en;
  const hash=()=>{try{return decodeURIComponent(location.hash.slice(1))}catch{return ''}};
  const sanitizeRoute=key=>key==='index'||!key?'home':key;
  function renderControls(){
    const links=EBCLayout.links(es,page==='home'?'index':page);
    header.innerHTML='<div class="site-nav"><a href="./index.html" class="ebc-lockup" aria-label="'+t('EBC Construction home','Inicio de EBC Construction')+'"><span class="ebc-mark"></span><span class="ebc-wordmark">EBC<small>Construction LLC</small></span></a><div class="nav-right"><nav class="nav-wide" aria-label="'+t('Main navigation','Navegación principal')+'">'+links+'</nav><button type="button" class="switch-lang" aria-label="'+t('Cambiar a español','Switch to English')+'">'+icon('globe')+(es?'EN':'ES')+'</button><button type="button" class="nav-menu" aria-label="'+t('Open menu','Abrir menú')+'" aria-controls="mobile-nav" aria-expanded="false">'+icon('menu')+'</button></div></div><nav class="nav-drawer" id="mobile-nav" aria-label="'+t('Mobile navigation','Navegación móvil')+'" hidden>'+links+'</nav>';
    quick.innerHTML='<div class="quick-links" id="quick-links" hidden><a href="#contact">'+icon('note')+t('Free estimate','Estimado gratis')+'</a><a href="mailto:ebcconstructionllcsc@gmail.com">'+icon('mail')+t('Email Edgar','Enviar correo')+'</a><a href="tel:+18644502954" data-action="call_click">'+icon('phone')+t('Call Edgar','Llamar a Edgar')+'</a><a href="sms:+18644502954">'+icon('chat')+t('Text Edgar','Mensaje a Edgar')+'</a></div><button class="quick-button" aria-controls="quick-links" aria-expanded="false" aria-label="'+t('Contact options','Opciones de contacto')+'">'+icon('chat')+'</button>';
    document.querySelector('.shell-skip').textContent=t('Skip to content','Ir al contenido');
    setHeader();
  }
  function toggleMenu(open){
    const btn=header.querySelector('.nav-menu');header.querySelector('.nav-drawer').hidden=!open;
    btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?t('Close menu','Cerrar menú'):t('Open menu','Abrir menú'));btn.innerHTML=icon(open?'close':'menu');
  }
  function toggleQuick(open){
    const btn=quick.querySelector('button');quick.querySelector('.quick-links').hidden=!open;btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?t('Close contact options','Cerrar opciones de contacto'):t('Contact options','Opciones de contacto'));btn.innerHTML=icon(open?'close':'chat');
  }
  function setHeader(){header.classList.toggle('solid',scrollY>50)}
  function renderBody(next){
    main.querySelectorAll('video').forEach(video=>{if(!video.paused)video.pause()});
    page=next;document.documentElement.lang=es?'es':'en';
    const f=window.EBCSections;
    if(page==='home'){
      main.innerHTML=EBCLayout.home(es);
      EBCGallery.mount(main,es);EBCFeatured.mount(main,es);
    }else{
      main.innerHTML=EBCPages.render(page,es);
    }
    f.mount(main,es);EBCPages.mount(main,es);EBCContact.mount(main,es);EBCCinema.mount(main,es);
    if(page!=='home'&&main.querySelector('.eg-projects'))EBCGallery.mount(main,es);
    footer.innerHTML=EBCContact.footer(es);
    const extra=document.createElement('nav');extra.className='ec-foot-extra';extra.setAttribute('aria-label',t('Explore EBC','Explorar EBC'));
    for(const [slug,en,sp] of [['service-areas','Service areas','Áreas de servicio'],['project-stories','Project albums','Álbumes de obra'],['films','Project films','Videos de obra'],['news','Field journal','Desde la obra']]){
      const a=document.createElement('a');a.href=window.ebcPageHref(slug);a.textContent=t(en,sp);extra.append(a)
    }
    footer.querySelector('.ec-footer-inner')?.append(extra);
    renderControls();
    if(page!=='home'){
      header.querySelectorAll('a[href^="#"]').forEach(a=>{const k=a.hash.slice(1);a.href=k==='home'?window.ebcHomeHref('home'):window.ebcPageHref(k)});
      footer.querySelectorAll('a[href^="#"]').forEach(a=>{const k=a.hash.slice(1);a.href=k==='home'?window.ebcHomeHref('home'):window.ebcPageHref(k)});
      quick.querySelector('a[href="#contact"]').href=window.ebcPageHref('contact')+'#estimate-form';
    }
    const h=main.querySelector('h1');if(h)document.title=h.textContent+' | EBC Construction LLC';
  }
  function destination(key){
    if(key==='reviews')return document.getElementById('testimonials');
    if(key==='why')return document.getElementById('why-ebc');
    const legacy={compare:'projects',portfolio:'cp-gallery','selected-work':'cp-video-section','project-updates':'featured-projects','our-services':'services','service-locations':'site-directory'};
    if(Object.hasOwn(legacy,key))return document.getElementById(legacy[key])||document.getElementById('projects');
    if(key==='estimate-form')return document.querySelector('.ec-estimate-form')||document.getElementById('contact');
    return document.getElementById(key);
  }
  function go(raw,mode='smooth',focus=false){
    let key=sanitizeRoute(raw);
    const existing=destination(key);
    if(!existing&&key!=='home'){
      const slug=window.ebcFindPage(key);
      if(slug&&slug!==page){location.assign(window.ebcPageHref(slug));return}
      if(page!=='home' && ['films','featured-projects','compare','team','why'].includes(key)){location.assign(window.ebcHomeHref(key));return}
    }
    toggleMenu(false);toggleQuick(false);
    const el=existing||main;
    if(focus){const spot=el.matches('form')?el:el.querySelector('h1,h2')||el;if(!spot.hasAttribute('tabindex'))spot.tabIndex=-1;spot.focus({preventScroll:true})}
    if(key==='home'||!existing)window.scrollTo({top:0,behavior:mode});else el.scrollIntoView({behavior:mode,block:'start'});
    setHeader();
  }
  function changeLanguage(){
    const host=Array.from(main.querySelectorAll('section[id],article[id]')).filter(el=>el.getBoundingClientRect().top<innerHeight*.45).pop();
    const anchor=host?.id,offset=host?.getBoundingClientRect().top||0,y=scrollY;
    es=!es;try{localStorage.setItem('ebc-lang',es?'es':'en')}catch{}
    renderBody(page);
    window.scrollTo(0,anchor&&document.getElementById(anchor)?scrollY+document.getElementById(anchor).getBoundingClientRect().top-offset:y);
    header.querySelector('.switch-lang').focus({preventScroll:true});
  }
  const motion=()=>limitedMotion.matches?'instant':'smooth';
  document.addEventListener('click',e=>{
    const target=e.target;
    if(target.closest('.nav-menu')){toggleMenu(header.querySelector('.nav-drawer').hidden);toggleQuick(false);return}
    if(target.closest('.switch-lang')){changeLanguage();return}
    if(target.closest('.quick-button')){toggleQuick(quick.querySelector('.quick-links').hidden);toggleMenu(false);return}
    if(!target.closest('.site-top'))toggleMenu(false);
    if(!target.closest('.quick-contact'))toggleQuick(false);
    const link=target.closest('a');if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0)return;
    const href=link.getAttribute('href')||'';

    if(!href.startsWith('#')||href==='#main'||href.length<2||e.defaultPrevented)return;

    e.preventDefault();
    if(link.dataset.category)EBCGallery.select(link.dataset.category,false);
    if(location.hash!==href)history.pushState(null,'',href);
    go(href.slice(1),motion(),true);
  });
  window.addEventListener('hashchange',()=>go(hash(),motion()));
  window.addEventListener('scroll',setHeader,{passive:true});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(!header.querySelector('.nav-drawer').hidden){toggleMenu(false);header.querySelector('.nav-menu').focus()}
    if(!quick.querySelector('.quick-links').hidden){toggleQuick(false);quick.querySelector('button').focus()}
  });
  matchMedia('(min-width:940px)').addEventListener('change',()=>toggleMenu(false));
  const filename=decodeURIComponent(location.pathname.split('/').filter(Boolean).pop()||'index').replace(/\.html$/,'');
  const initial=window.ebcFindPage(filename);
  const rootEntry=['index','legacy','signature','home',''].includes(filename);
  const composite=window.EBCPageCatalog.aliases[filename+'.html#'+hash()]||window.EBCPageCatalog.aliases[filename+'#'+hash()];
  if(!rootEntry&&composite&&composite!==initial){location.replace(window.ebcPageHref(composite)+location.search);return}
  if(rootEntry && hash()==='films'){location.replace('./films.html'+location.search+'#cp-video-section');return}
  const legacyHash=rootEntry&&hash()&&!['index','main','home','services','projects','contact','about','team','why','compare','films','reviews','testimonials','featured-projects','project-gallery','service-locations','our-services','estimate-form'].includes(hash())?window.ebcFindPage(hash()):null;
  if(legacyHash&&legacyHash!=='index'){location.replace(window.ebcPageHref(legacyHash)+location.search);return}
  if(filename==='contact' && self!==top && new URLSearchParams(location.search).get('view')==='inline'){location.replace('./estimate-request.html'+location.search+location.hash);return}
  if(filename==='legacy'||filename==='signature'){location.replace('./index.html'+location.search+location.hash);return}
  renderBody(rootEntry?'home':(initial||'home'));
  if(hash())requestAnimationFrame(()=>go(hash(),'instant'));
})();
