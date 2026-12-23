(() => {
  const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const label = (value, es) => Array.isArray(value) ? value[Number(es)] || value[0] : value;
  const get = () => window.EBCFilmLibrary || {films:[],background:null};
  const film = key => get().films.find(item=>item.id===key);
  const frames = new Map();
  const icon = (name) => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+({
    volume:'<path d="m11 5-5 4H3v6h3l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    mute:'<path d="m11 5-5 4H3v6h3l5 4zM16 9l5 6m0-6-5 6"/>',
    play:'<path d="m8 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
    pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>'
  }[name]||'')+'</svg>';
  const tr=(es,a,b)=>es?b:a;
  const seconds = n => Number.isFinite(n) && n>0 ? Math.floor(Math.round(n)/60)+':'+String(Math.round(n)%60).padStart(2,'0') : '';
  function backdrop(es, item, hero = true) {
    if(!item) return '';
    const title=esc(label(item.title,es)),play=tr(es,'Play video','Reproducir video'),pause=tr(es,'Pause video','Pausar video');
    const on=tr(es,'Sound on','Activar sonido'),off=tr(es,'Mute','Silenciar');
    return '<div class="cinema-backdrop" data-moving-surface><video loop muted playsinline preload="none" data-cin-src="'+esc(item.src)+'" poster="'+esc(item.poster)+'" aria-label="'+title+'"></video></div><div class="cinema-back-controls" data-cinema-controls data-play="'+play+'" data-pause="'+pause+'" data-on="'+on+'" data-off="'+off+'"><button type="button" data-movie-play aria-label="'+play+'">'+icon('play')+'</button>'+(item.audio?'<button type="button" data-movie-volume aria-pressed="false">'+icon('mute')+'<span>'+on+'</span></button>':'')+'</div>';
  }
  function background(es) {return backdrop(es,get().background);}
  const tags = {all:['All films','Todos'],cruz:['Anderson','Anderson'],california:['California Style','California Style'],concrete:['Concrete','Concreto'],decks:['Deck build','Construcción del deck'],welding:['Welding','Soldadura'],sitework:['Site preparation','Preparación del terreno'],crew:['Crew','Cuadrilla'],before:['Before & after','Antes y después'],facebook:['Facebook','Facebook']};
  const batchSize = 6;
  function filmCard(item, es) {
    const title = esc(label(item.title, es));
    const poster = item.poster
      ? '<img loading="lazy" decoding="async" src="'+esc(item.poster)+'" alt="">'
      : '<span class="cn-social-cover">Facebook<small>'+esc(item.author)+'</small></span>';
    const duration = seconds(item.duration);
    return '<figure class="cn-card"><a class="cn-card-link" href="'+esc(item.src || item.permalink)+'" data-cin-card="'+esc(item.id)+'" aria-haspopup="dialog" aria-label="'+tr(es,'Watch ','Ver ')+title+'">'+
      '<span class="cn-cover">'+poster+'<span class="cn-card-play">'+icon('play')+'</span>'+(duration?'<small class="cn-duration">'+duration+'</small>':'')+'</span>'+
      '<span class="cn-card-title">'+title+'</span></a></figure>';
  }
  function sourceLink(item, es) {
    if (!item.permalink) return '';
    return '<a class="cn-source" target="_blank" rel="noopener noreferrer" href="'+esc(item.permalink)+'">'+tr(es,'Open on Facebook','Ver en Facebook')+'</a>';
  }
  function nativeVideo(item, es) {
    return '<video controls playsinline preload="none" src="'+esc(item.src)+'"'+(item.poster?' poster="'+esc(item.poster)+'"':'')+' aria-label="'+esc(label(item.title,es))+'"></video>';
  }
  function galleryDialog(key, es) {
    const titleId = 'cn-view-title-'+key;
    return '<dialog class="cn-viewer" aria-labelledby="'+titleId+'"><div class="cn-viewer-shell">'+
      '<header><h3 id="'+titleId+'" data-cin-title></h3><button type="button" data-cin-close aria-label="'+tr(es,'Close video','Cerrar video')+'">×</button></header>'+
      '<div class="cn-viewer-stage"></div><div class="cn-viewer-bottom">'+
      '<button type="button" data-cin-dir="-1" aria-label="'+tr(es,'Previous video','Video anterior')+'">‹</button>'+
      '<span data-cin-counter aria-live="polite"></span>'+
      '<button type="button" data-cin-dir="1" aria-label="'+tr(es,'Next video','Video siguiente')+'">›</button></div>'+
      '<div data-cin-details></div></div></dialog>';
  }
  function rail(key, items, es, options={}) {
    const ids = new Set();
    const list = items.filter(item => !ids.has(item.id) && ids.add(item.id));
    if (!list.length) return '';
    const all = Boolean(options.all);
    const title = options.title || tr(es,'From the job site','Desde la obra');
    const id = key==='home'?'films':'page-films';
    const header = '<header><h2>'+esc(title)+'</h2></header>';
    const open = '<section class="cinema-collection" data-film-rail="'+esc(key)+'" id="'+id+'"><div class="cn-inner">';
    if (!all && list.length===1 && !list[0].embedOnly) {
      const item = list[0];
      return open+header+'<figure class="cn-inline">'+nativeVideo(item,es)+'<figcaption>'+esc(label(item.title,es))+
        (item.audio===false?' · '+tr(es,'Silent excerpt','Fragmento sin sonido'):'')+' '+sourceLink(item,es)+'</figcaption></figure></div></section>';
    }
    frames.set(key,{list, es});
    const categories=Object.keys(tags).filter(tag=>tag==='all'||list.some(item=>item.tags?.includes(tag)));
    const filters=all?'<div class="cn-filters" role="group" aria-label="'+tr(es,'Filter videos','Filtrar videos')+'">'+
      categories.map(tag=>'<button type="button" data-cin-filter="'+tag+'" aria-pressed="'+String(tag==='all')+'">'+esc(label(tags[tag],es))+'</button>').join('')+'</div>':'';
    const cards = list.slice(0,batchSize).map(item=>filmCard(item,es)).join('');
    const count = list.length+' '+(list.length===1?'video':'videos');
    return open+header+filters+'<p class="cn-count" data-cin-count aria-live="polite">'+count+'</p>'+
      '<div class="cn-cards">'+cards+'</div><button type="button" class="cn-more" data-cin-more'+(list.length<=batchSize?' hidden':'')+'>'+
      tr(es,'Show more videos','Ver más videos')+'</button>'+galleryDialog(key,es)+'</div></section>';
  }
  function library(es) {
    return rail('home',get().films.filter(item=>item.showcase!==false),es,{all:true,title:tr(es,'On site with EBC','En obra con EBC')});
  }
  function forPage(slug,p,es){
    const films=get().films, exact=films.filter(item=>item.pages?.includes(slug));
    const originals=(p.videos||[]).filter(v=>v.src).map((v,i)=>films.find(f=>f.src===v.src)||{
      id:'source-'+slug+'-'+i,src:v.src,poster:v.poster||p.cover,title:v.title||p.title,tags:[],audio:null
    }).filter(f=>!f.embedOnly||f.permalink);
    const trade=slug+' '+(p.category||'')+' '+(p.title||[]).join(' ');
    let theme=/weld|soldadura|metalwork/i.test(trade)?'welding':/porch|deck|terraza de madera/i.test(trade)?'decks':/anderson-cali/.test(slug)?'cruz':/concret|pati|slab|driveway|california/i.test(trade)?'concrete':null;
    if(p.kind==='state'||p.kind==='county')theme=null;
    const isCase=['story','album','project'].includes(p.kind);
    if(slug==='california-style'||slug==='california-style-patios')theme='california';
    const relatedTheme=theme&&!isCase?films.filter(item=>item.tags?.includes(theme)&&!item.embedOnly):[];
    // Case films must belong to the case shown. Nearby regional work is labeled separately.
    const sourceProof=exact.concat(originals).filter((item,i,all)=>all.findIndex(x=>x.src===item.src&&x.permalink===item.permalink)===i);
    const chosen=isCase?sourceProof:exact.concat(relatedTheme,originals);
    if(!chosen.length){
      const menu=['cruz','concrete','decks','welding'].map(k=>films.find(f=>f.tags?.includes(k)&&f.audio)).filter(Boolean);
      return rail('area-'+slug,menu,es,{title:tr(es,'Work from EBC’s portfolio','Obras del portafolio de EBC'),eyebrow:tr(es,'In the field','En obra')});
    }
    return rail('page-'+slug,chosen.slice(0,12),es,{title:isCase?tr(es,'Watch this project','Mira esta obra'):tr(es,'Watch the work','La obra en video'),eyebrow:tr(es,'Project films','Videos de obra')});
  }
  function strip(key,es){
    const entry=film(get().bands?.[key]);
    if(!entry||entry.embedOnly)return '';
    return '<figure class="cinema-strip" aria-label="'+esc(label(entry.title,es))+'">'+backdrop(es,entry,false)+'<figcaption>'+esc(label(entry.title,es))+'</figcaption></figure>';
  }
  let teardown=()=>{};
  function mount(root,es){
    teardown();
    const ctl=new AbortController(),opts={signal:ctl.signal},reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const bg=[...root.querySelectorAll('[data-moving-surface]')].map(box=>({video:box.querySelector('video'),btn:box.parentElement.querySelector('[data-cinema-controls]'),inView:false,manual:null}));
    function attach(v){if(!v.hasAttribute('src')&&v.dataset.cinSrc)v.src=v.dataset.cinSrc}
    function play(v){attach(v);const attempt=v.play();if(attempt?.catch)attempt.catch(()=>{v.dataset.rejected='1'})}
    const intro=root.querySelector('#edgar-film');
    if(intro){
      intro.addEventListener('play',()=>otherAudio(intro),opts);
      root.querySelector('[data-watch-edgar]')?.addEventListener('click',event=>{
        if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
        event.preventDefault();
        intro.scrollIntoView({block:'center',behavior:reduced.matches?'instant':'smooth'});
        intro.focus({preventScroll:true});
        intro.play().catch(()=>{});
      },opts);
    }
    function otherAudio(v){root.querySelectorAll('video').forEach(other=>{if(v!==other&&!other.paused&&!other.muted)other.pause()})}
    function sync(item){
      const {btn,video}=item;if(!btn)return;
      const playBtn=btn.querySelector('[data-movie-play]'),snd=btn.querySelector('[data-movie-volume]');
      playBtn.innerHTML=icon(video.paused?'play':'pause');playBtn.setAttribute('aria-label',video.paused?btn.dataset.play:btn.dataset.pause);
      if(snd){snd.setAttribute('aria-pressed',String(!video.muted));snd.innerHTML=icon(video.muted?'mute':'volume')+'<span>'+(video.muted?btn.dataset.on:btn.dataset.off)+'</span>'}
    }
    function update(item){
      if(!item.inView||document.hidden||document.documentElement.classList.contains('cn-view-open')){item.video.pause();return}
      if(item.manual??(!reduced.matches&&!navigator.connection?.saveData))play(item.video);else item.video.pause();
    }
    const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(entry=>{const item=bg.find(x=>x.video===entry.target);if(item){item.inView=entry.isIntersecting;update(item)}else if(!entry.isIntersecting){entry.target.pause()}}),{threshold:.06}):null;
    for(const item of bg){
      const {video,btn}=item;if(!btn)continue;video.muted=true;
      ['play','pause','volumechange'].forEach(type=>video.addEventListener(type,()=>sync(item),opts));
      btn.querySelector('[data-movie-play]').addEventListener('click',()=>{item.inView=true;item.manual=video.paused;update(item)},opts);
      btn.querySelector('[data-movie-volume]')?.addEventListener('click',()=>{video.muted=!video.muted;if(!video.muted){otherAudio(video);item.inView=true;item.manual=true;play(video)}sync(item)},opts);
      sync(item);observer?.observe(video);
    }
    const galleries = [];
    const watchPlayer = video => {
      if (!video) return;
      observer?.observe(video);
      video.addEventListener('play',()=>otherAudio(video),opts);
    };
    root.querySelectorAll('.cn-inline video').forEach(watchPlayer);
    document.addEventListener('visibilitychange',()=>{
      if (document.hidden) root.querySelectorAll('video').forEach(video=>video.pause());
      else bg.forEach(update);
    },opts);
    reduced.addEventListener('change',()=>bg.forEach(update),opts);

    root.querySelectorAll('[data-film-rail]').forEach(section => {
      const dialog = section.querySelector('.cn-viewer');
      const data = frames.get(section.dataset.filmRail);
      if (!dialog || !data) return;
      const cards = section.querySelector('.cn-cards');
      const more = section.querySelector('[data-cin-more]');
      const stage = dialog.querySelector('.cn-viewer-stage');
      const close = dialog.querySelector('[data-cin-close]');
      let subset = data.list, shown = Math.min(batchSize,subset.length), index = 0, origin;

      function stopFilm() {
        const video = stage.querySelector('video');
        if (video) {
          video.pause();
          video.removeAttribute('src');
          video.load();
        }
        stage.replaceChildren();
      }
      function closeViewer() {
        stopFilm();
        document.documentElement.classList.remove('cn-view-open');
        if (origin?.isConnected) origin.focus({preventScroll:true});
        origin = null;
        bg.forEach(update);
      }
      function showFilm() {
        stopFilm();
        const item = subset[index];
        const title = label(item.title,data.es);
        dialog.querySelector('[data-cin-title]').textContent = title;
        dialog.querySelector('[data-cin-counter]').textContent = (index+1)+' / '+subset.length;
        dialog.querySelectorAll('[data-cin-dir]').forEach(button=>button.disabled=subset.length<2);
        dialog.querySelector('[data-cin-details]').innerHTML = (item.audio===false?'<small>'+tr(data.es,'Silent excerpt','Fragmento sin sonido')+'</small>':'')+sourceLink(item,data.es);
        if (item.embedOnly) {
          // Only contact Facebook after the visitor selects this film.
          const frame = document.createElement('iframe');
          frame.title = title;
          frame.allow = 'autoplay; fullscreen; picture-in-picture';
          frame.allowFullscreen = true;
          frame.src = 'https://www.facebook.com/plugins/video.php?show_text=0&href='+encodeURIComponent(item.permalink);
          stage.append(frame);
        } else {
          stage.innerHTML = nativeVideo(item,data.es);
          const video = stage.querySelector('video');
          video.addEventListener('play',()=>otherAudio(video));
          // Native controls remain available when playback requires a second gesture.
          video.play()?.catch(()=>{});
        }
      }
      function advance(delta) {
        index = (index+delta+subset.length)%subset.length;
        showFilm();
      }
      function addCards() {
        const start = shown;
        const next = subset.slice(shown,shown+batchSize);
        cards.insertAdjacentHTML('beforeend',next.map(item=>filmCard(item,data.es)).join(''));
        shown += next.length;
        more.hidden = shown>=subset.length;
        return cards.children[start]?.querySelector('a');
      }
      close.addEventListener('click',()=>dialog.close(),opts);
      dialog.addEventListener('close',closeViewer,opts);
      dialog.addEventListener('click',event=>{
        if (event.target===dialog) {
          const bounds=dialog.getBoundingClientRect();
          if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom) dialog.close();
        }
        const direction=event.target.closest('[data-cin-dir]');
        if(direction) advance(Number(direction.dataset.cinDir));
      },opts);
      dialog.addEventListener('keydown',event=>{
        if(event.target.closest('video, iframe')||event.altKey||event.metaKey||event.ctrlKey) return;
        if(event.key==='ArrowLeft'||event.key==='ArrowRight') {
          event.preventDefault(); advance(event.key==='ArrowLeft'?-1:1);
        }
      },opts);
      section.addEventListener('click',event=>{
        const card = event.target.closest('[data-cin-card]');
        if (card) {
          if (event.ctrlKey||event.metaKey||event.altKey||event.shiftKey||typeof dialog.showModal!=='function') return;
          index = subset.findIndex(item=>item.id===card.dataset.cinCard);
          if (index<0) return;
          event.preventDefault();
          origin=card;
          root.querySelectorAll('video').forEach(video=>{if(!video.paused)video.pause()});
          dialog.showModal(); document.documentElement.classList.add('cn-view-open');
          showFilm(); close.focus({preventScroll:true});
          return;
        }
        if(event.target.closest('[data-cin-more]')) {
          addCards()?.focus();
          return;
        }
        const filter = event.target.closest('[data-cin-filter]');
        if(!filter) return;
        const tag=filter.dataset.cinFilter;
        subset = tag==='all'?data.list:data.list.filter(item=>item.tags?.includes(tag));
        section.querySelectorAll('[data-cin-filter]').forEach(button=>button.setAttribute('aria-pressed',String(button===filter)));
        cards.replaceChildren(); shown=0; addCards();
        section.querySelector('[data-cin-count]').textContent = subset.length+' '+(subset.length===1?'video':'videos');
      },opts);
      galleries.push(()=>{if(dialog.open){dialog.close();closeViewer()}});
    });
    teardown=()=>{
      galleries.forEach(dispose=>dispose());
      ctl.abort();observer?.disconnect();bg.forEach(item=>item.video.pause());
    };
  }
  window.EBCCinema={background,library,page:forPage,strip,mount};
})();
