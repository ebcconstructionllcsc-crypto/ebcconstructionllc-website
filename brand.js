
window.EBCSections = (() => {
  const imageRoot = './assets/images/';
  const img = path => path.includes('/') ? imageRoot + path : window.ebcPhoto(path);
  const text = (en, es) => [en, es];
  const at = (pair, es) => pair[es ? 1 : 0];
  const heading = (tag, title) => '<div class="ebs-heading ebs-reveal"><p class="ebs-kicker">' + tag + '</p><h2>' + title + '</h2></div>';
  const icons = {
    message: '<path d="M21 11.5a8.3 8.3 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.3 8.3 0 0 1-3.8-.9L3 21l1.9-5.7a8.3 8.3 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.3 8.3 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.4Z"/>',
    ruler: '<path d="m3 16 13-13 5 5L8 21zM13 6l2 2m-5 1 2 2m-5 1 2 2"/>',
    pattern: '<path d="m12 2 9 10-9 10L3 12zM7.5 7l9 10m-9 0 9-10"/>',
    left: '<path d="m14.5 6-6 6 6 6"/>',
    right: '<path d="m9.5 6 6 6-6 6"/>'
  };
  const icon = name => '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">' + icons[name] + '</svg>';

  function about(es) {
    const stats = [
      ['2026', text('Year founded', 'Año de fundación')],
      ['7', text('Upstate cities served', 'Ciudades del Upstate')],
      ['3', text('States in our service area', 'Estados en nuestra zona de servicio')]
    ];
    return `<section class="ebs" id="about"><div class="ebs-inner">
      <div class="ebs-stats ebs-reveal">${stats.map(([num, label]) => `<div><strong>${num}</strong><span>${at(label, es)}</span></div>`).join('')}</div>
      <div class="ebs-about-grid"><video id="edgar-film" class="ebc-edgar-film" controls playsinline preload="none" width="512" height="910" poster="./media/edgar-upstate.jpg" src="./media/edgar-upstate.mp4" aria-label="${es ? 'Edgar Aguilar presenta EBC Construction (en inglés)' : 'Edgar Aguilar introduces EBC Construction'}"></video>
      <div class="ebs-about-copy ebs-reveal"><p class="ebs-kicker">${es ? 'Sobre EBC' : 'About EBC'}</p><h2>${es ? 'De Greer a todo el Upstate.' : 'From Greer, across the Upstate.'}</h2>
      <p>${es ? 'Edgar Bolaños Aguilar fundó EBC Construction en Greer, Carolina del Sur. Construimos entradas, patios y espacios exteriores para los vecinos de nuestra región. Nuestros cortes en diamante y bordes curvos le dan al concreto el acabado California Style que distingue a EBC.' : 'Edgar Bolaños Aguilar founded EBC Construction in Greer, South Carolina. We build driveways, patios and outdoor spaces for homeowners across the Upstate. Diamond-pattern joints and curved edges give our California Style concrete its distinctive finish.'}</p>
      <blockquote><span lang="en">“The concrete patio Edgar did for me turned out amazing!”</span><cite>Jarrett Sosnowski · Google</cite></blockquote><a href="./films.html#cp-video-section">${es ? 'Ver más videos de obras' : 'Watch more project videos'} →</a></div></div>
      </div></section>`;
  }

  const teamMembers = [
    {
      name: text('Edgar Bolaños Aguilar', 'Edgar Bolaños Aguilar'),
      role: text('Founder & owner', 'Fundador y propietario'),
      desc: text('Edgar walks the site with you, prepares the estimate and helps you choose the layout, drainage and finish for your property.', 'Edgar visita la obra contigo, prepara el estimado y te ayuda a elegir el trazo, el drenaje y el acabado para tu propiedad.'),
      image: 'ebc-founder-portrait.webp',
      alt: text('Edgar Bolaños Aguilar, founder of EBC', 'Edgar Bolaños Aguilar, fundador de EBC')
    },
    {
      name: text('The EBC field crew', 'La cuadrilla de EBC'),
      role: text('Site preparation & concrete finishing', 'Preparación de terreno y acabado de concreto'),
      desc: text('Our crew sets the forms, places the concrete and finishes the surface and joints that shape every driveway and patio.', 'Nuestra cuadrilla coloca la cimbra, vacía el concreto y da forma a la superficie y las juntas de cada entrada y patio.'),
      image: 'gallery-20261002/crew-screeding-concrete-720.webp',
      alt: text('EBC crew leveling a fresh concrete pour', 'Cuadrilla de EBC nivelando concreto fresco')
    }
  ];

  function pager(kind, count, labels, es) {
    const prev = es ? 'Anterior' : 'Previous';
    const next = es ? 'Siguiente' : 'Next';
    return `<div class="ebs-pager" data-ebs-pager="${kind}">
      <button type="button" data-ebs-step="-1" aria-label="${prev}">${icon('left')}</button>
      <div class="ebs-dots">${Array.from({ length: count }, (_, i) => `<button type="button" data-ebs-index="${i}" aria-label="${labels[i]}" aria-pressed="${i === 0}"><span></span></button>`).join('')}</div>
      <button type="button" data-ebs-step="1" aria-label="${next}">${icon('right')}</button></div>`;
  }

  function team(es) {
    return `<section class="ebs" id="team"><div class="ebs-inner">${heading(es ? 'Nuestro equipo' : 'Our team', es ? 'Detrás de cada obra' : 'The people behind the work')}
      <div class="ebs-team-track">${teamMembers.map(member => `<article class="ebs-person ebs-reveal"><div><img loading="lazy" width="600" height="750" src="${img(member.image)}" alt="${at(member.alt, es)}"></div>
      <h3>${at(member.name, es)}</h3><p class="ebs-role">${at(member.role, es)}</p><p>${at(member.desc, es)}</p></article>`).join('')}</div>
      ${pager('team', teamMembers.length, teamMembers.map(member => at(member.name, es)), es)}</div></section>`;
  }

  const serviceList = [
    ['concrete', 'curved-driveway-finish-1440.webp', text('Driveways & extensions', 'Entradas y ampliaciones'), text('Concrete approaches, turnarounds and additional parking.', 'Accesos de concreto, retornos y espacio adicional para estacionar.')],
    ['concrete', 'resultado-07.webp', text('Patios & walkways', 'Patios y banquetas'), text('Outdoor living spaces and paths with California Style joints.', 'Espacios exteriores y senderos con juntas estilo California.')],
    ['concrete', 'portfolio/finish/large-slab-finishing-720.webp', text('Concrete slabs', 'Losas de concreto'), text('Level foundations for workshops, carports and outbuildings.', 'Bases niveladas para talleres, cocheras y construcciones auxiliares.')],
    ['walls', 'curved-block-wall-wide-1440.webp', text('Retaining walls', 'Muros de contención'), text('Block walls for slopes, garden beds and pool areas.', 'Muros de bloque para pendientes, jardines y áreas de alberca.')],
    ['landscaping', 'sod-2.webp', text('Landscaping & pavers', 'Paisajismo y adoquines'), text('Sod, grading and paver surfaces to finish your yard.', 'Césped, nivelación y superficies de adoquín para tu jardín.')],
    ['decks', 'journal-20261101/deck-1.webp', text('Porches & decks', 'Porches y terrazas'), text('Outdoor wood structures and connections to your home.', 'Estructuras de madera y espacios que conectan con tu casa.')],
    ['welding', 'welding-1.webp', text('Welding & fabrication', 'Soldadura y fabricación'), text('Metalwork and repairs in the shop and on the job site.', 'Trabajos en metal y reparaciones en taller y en obra.')]
  ];

  function services(es) {
    return `<section id="services" class="ebs"><div class="ebs-inner">${heading(es ? 'Nuestros servicios' : 'Our services', es ? 'Lo que construimos' : 'What we build')}
      <div class="ebs-service-grid">${serviceList.map(([category, image, title, desc], i) => `<article class="ebs-service-block"><a href="#projects" data-category="${category}" style="--ebs-delay:${Math.min(i, 3) * 65}ms" class="ebs-service ebs-reveal">
      <div class="ebs-service-image"><img loading="lazy" width="640" height="480" src="${img(image)}" alt=""></div>
      <h3>${at(title, es)}</h3><p>${at(desc, es)}</p><span>${es ? 'Ver obras' : 'See the work'}</span></a><a class="ebs-service-page" href="${window.ebcPageHref(['concrete-driveways','concrete-patios','concrete-slabs','retaining-walls','landscaping-pavers','porches-decks','welding'][i])}">${es ? 'Detalles del servicio' : 'Service details'}</a></article>`).join('')}
      <div class="ebs-service-contact ebs-reveal">${icon('message')}<h3>${es ? '¿Tienes otro proyecto?' : 'Something else in mind?'}</h3><p>${es ? 'Cuéntale a Edgar lo que quieres construir.' : 'Tell Edgar what you have in mind.'}</p>
      <a href="#contact">${es ? 'Contáctanos' : 'Contact us'}</a></div></div></div></section>`;
  }

  function why(es) {
    const points = [
      ['message', text('Talk to the owner', 'Habla con el dueño'), text('Plan your project directly with Edgar. EBC serves homeowners in English and Spanish.', 'Planea tu proyecto con Edgar. EBC atiende en inglés y en español.')],
      ['ruler', text('Plan the layout', 'Trazo a tu medida'), text('We look at slopes, drainage and how you use the space.', 'Revisamos la pendiente, el drenaje y cómo vas a usar el espacio.')],
      ['pattern', text('Choose your finish', 'Elige el acabado'), text('Straight joints, diamond patterns and curves cut to fit your property.', 'Juntas rectas, cortes en diamante y curvas adaptadas a tu propiedad.')]
    ];
    return `<section id="why-ebc" class="ebs ebs-muted"><div class="ebs-inner">
      ${heading(es ? 'Por qué EBC' : 'Why EBC', es ? 'Lo que puedes esperar' : 'What you can expect')}
      <div class="ebs-why-grid">${points.map(([glyph, title, description]) => `<div class="ebs-why-point ebs-reveal"><span class="ebs-icon">${icon(glyph)}</span><h3>${at(title, es)}</h3><p>${at(description, es)}</p></div>`).join('')}</div></div></section>`;
  }

  const reviews = [
    ["Pavlo Mykhaylenko", text("Great work.very honest  and professional workers,they know what they doing.Very easy to work with. Reasonable  prices.They clean after themselves", "Gran trabajo. Trabajadores muy honestos y profesionales; saben lo que hacen. Muy fácil trabajar con ellos. Precios razonables. Limpian después de terminar."), "https://maps.google.com/maps?cid=7795189015929654933", true],
    ["Cam Epps", text("Incredible work and very professional. We love our patio and the diamond expansion lines that Edgar and his crew did. Unlike anything else I’ve seen. This guy has a gift.", "Trabajo increíble y muy profesional. Nos encanta nuestro patio y las juntas de expansión en diamante que Edgar y su equipo hicieron. No se parece a nada que haya visto antes. Este hombre tiene un don."), "https://maps.google.com/maps?cid=7795189015929654933", true],
    ['Jarrett Sosnowski', text('The concrete patio Edgar did for me turned out amazing!', '¡El patio de concreto que Edgar me hizo quedó increíble!'), 'https://www.google.com/maps/reviews/data=!4m4!14m3!1m2!2m1!1sCi9DQUlRQUNvZENodHljRjlvT200d2VqWnNVR05YZVhaNGJ6SjNOMWxDZFU1eU9HYxAB'],
    ['Andres Londono', text('We are extremely happy with how our driveway looks after EBC completed the extension!', '¡Estamos muy contentos con cómo quedó nuestra entrada después de que EBC terminó la ampliación!'), 'https://maps.app.goo.gl/6uTV5XoGNbAy4a2G8'],
    ['Emily Beshay', text('They kept the project schedule, respect our budget, and maintained a clean, safe job site.', 'Cumplieron con el calendario del proyecto, respetaron nuestro presupuesto y mantuvieron la obra limpia y segura.'), 'https://maps.app.goo.gl/gifpnq3R9hmpe2tt5']
  ];

  function testimonials(es) {
    return `<section id="testimonials" class="ebs"><div class="ebs-inner ebs-review-inner">
      ${heading(es ? 'Reseñas' : 'Testimonials', es ? 'Palabras de nuestros clientes' : 'From our homeowners')}
      <div class="ebs-feedback ebs-reveal">${reviews.map(([name, review, source, profileLink], i) => `<div data-ebs-review="${i}" ${i ? 'hidden' : ''}>
      <blockquote>“${at(review, es)}”</blockquote><div class="ebs-stars" aria-label="${es ? '5 de 5 estrellas' : '5 out of 5 stars'}">★★★★★</div>
      <strong>${name}</strong><small>${es ? 'Reseña de Google · Traducción del inglés' : 'Google review'}</small>
      <a class="ebs-source" href="${source}" target="_blank" rel="noopener noreferrer">${profileLink ? (es ? 'Ver reseñas en Google' : 'See reviews on Google') : (es ? 'Ver reseña original' : 'Read original review')}</a></div>`).join('')}
      ${pager('reviews', reviews.length, reviews.map(r => r[0]), es)}</div></div></section>`;
  }

  let cleanUp = () => {};
  function mount(root = document) {
    cleanUp();
    const scope = new AbortController();
    const signal = scope.signal;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const disposals = [];
    cleanUp = () => { scope.abort(); disposals.forEach(f => f()); };
    if ('IntersectionObserver' in window && !reduced) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.animate([{transform:'translateY(14px)', opacity:0.2},{transform:'translateY(0)',opacity:1}], {duration:480, easing:'ease-out', delay:Number.parseInt(entry.target.style.getPropertyValue('--ebs-delay'),10)||0});
            observer.unobserve(entry.target);
          }
        });
      }, {threshold:0.08});
      root.querySelectorAll('.ebs-reveal').forEach(el => observer.observe(el));
      disposals.push(() => observer.disconnect());
    }

    const syncDots = (pager, index) => {
      pager.querySelectorAll('[data-ebs-index]').forEach(dot => dot.setAttribute('aria-pressed', String(Number(dot.dataset.ebsIndex) === index)));
    };
    const bindPager = (pager, index, change) => {
      pager.addEventListener('click', event => {
        const button = event.target.closest('button');
        if (!button) return;
        const target = button.hasAttribute('data-ebs-index') ? Number(button.dataset.ebsIndex) : index() + Number(button.dataset.ebsStep);
        change(target);
      }, {signal});
    };
    const teamPager = root.querySelector('[data-ebs-pager="team"]');
    if (teamPager) {
      const track = root.querySelector('.ebs-team-track');
      let index=0;
      const teamScroll = n => {
        index=Math.max(0,Math.min(n,track.children.length-1));
        const card=track.children[index];
        track.scrollTo({left:card.offsetLeft-track.children[0].offsetLeft,behavior:reduced?'auto':'smooth'});
        syncDots(teamPager,index);
      };
      bindPager(teamPager, () => index, teamScroll);
      track.addEventListener('scroll', () => {
        const left=track.getBoundingClientRect().left;
        index=[...track.children].reduce((best,card,i,all)=>Math.abs(card.getBoundingClientRect().left-left)<Math.abs(all[best].getBoundingClientRect().left-left)?i:best,0);
        syncDots(teamPager,index);
      }, {passive:true,signal});
    }
    const reviewPager = root.querySelector('[data-ebs-pager="reviews"]');
    if (reviewPager) {
      let index=0;
      let timer;
      const feedback = reviewPager.closest('.ebs-feedback');
      const cards = [...feedback.querySelectorAll('[data-ebs-review]')];
      const show = n => {
        index=(n+cards.length)%cards.length;
        cards.forEach((card,i) => {card.hidden=i!==index;});
        syncDots(reviewPager,index);
      };
      const stop = () => { clearInterval(timer); };
      const start = () => {
        stop();
        if (!reduced && !document.hidden && !feedback.matches(':hover,:focus-within')) timer=setInterval(() => show(index+1),8000);
      };
      bindPager(reviewPager, () => index, n => {show(n);start();});
      feedback.addEventListener('mouseenter',stop,{signal});
      feedback.addEventListener('mouseleave',start,{signal});
      feedback.addEventListener('focusin',stop,{signal});
      feedback.addEventListener('focusout',()=>queueMicrotask(start),{signal});
      document.addEventListener('visibilitychange',start,{signal});
      start();
      disposals.push(stop);
    }
  }
  return {about,team,services,why,testimonials,mount};
})();

(function () {
  'use strict';

  const origin = './assets/images/';
  const social = 'https://www.facebook.com/EdgarAguilarEBC/';
  const categories = {
    all: ['All', 'Todos'], concrete: ['Concrete', 'Concreto'], walls: ['Walls', 'Muros'],
    landscaping: ['Landscaping', 'Paisajismo'], decks: ['Decks', 'Terrazas'], welding: ['Welding', 'Soldadura']
  };
  const local = new Set([
    'before-1.webp', 'after-1.webp', 'sod-2.webp', 'curved-block-wall-wide-1440.webp',
    'driveway-3.webp', 'welding-1.webp', 'curved-driveway-finish-1440.webp',
    'residential-driveway-finish-1440.webp', 'driveway-diagonal-joints-wide.webp',
    'welder-ebc-shirt.webp', 'welding-after-dark.webp', 'welding-arc-close.webp'
  ]);
  const image = path => {
    const filename = path.slice(path.lastIndexOf('/') + 1);
    if (local.has(filename) && typeof window.ebcPhoto === 'function') return window.ebcPhoto(filename);
    return origin + path;
  };
  const pairs = [
    ['journal-20261109/before-1.webp','journal-20261109/after-1.webp','Driveway and curved walkways','Entrada y banquetas curvas'],
    ['journal-20261108/poolside-before.webp','journal-20261108/poolside-wall-finished.webp','Poolside retaining wall','Muro de contención junto a la piscina'],
    ['journal-20261117/sod-preparation.webp','journal-20261117/sod-lawn.webp','Fresh sod installation','Instalación de césped'],
    ['journal-20261117/extension-before-left.webp','journal-20261117/extension-after-left.webp','Driveway extension','Ampliación de entrada'],
    ['journal-20261108/concrete-before.webp','journal-20261108/concrete-finished-1.webp','Backyard concrete patio','Patio trasero de concreto'],
    ['journal-20261117/deck-connection-before.webp','journal-20261117/deck-connection-finished.webp','Driveway-to-deck connection','Acceso de la entrada a la terraza']
  ];
  const works = [
    ['concrete','portfolio/finish/curved-driveway-finish-1440.webp','A curved concrete driveway','Entrada curva de concreto'],
    ['walls','retaining-walls-20261006/curved-block-wall-wide-1440.webp','Curved block retaining wall','Muro de contención curvo de bloque'],
    ['concrete','project-stories/03-patio-diamante/resultado-07.webp','California Style diamond patio','Patio California Style con juntas en diamante'],
    ['welding','welder-ebc-shirt.webp','EBC welder preparing the electrode holder','Soldador de EBC preparando el portaelectrodos'],
    ['landscaping','journal-20261117/sod-river-rock.webp','River rock at the edge of a lawn','Borde de piedra de río junto al césped'],
    ['concrete','project-stories/01-acceso-ladrillo/resultado-09.webp','Completed brick-accented entrance','Acceso terminado con detalle de ladrillo'],
    ['decks','journal-20261101/deck-1.webp','Residential deck','Terraza residencial'],
    ['concrete','portfolio/finish/residential-driveway-finish-1440.webp','Residential driveway finish','Acabado de una entrada residencial'],
    ['welding','journal-20261101/welding-1.webp','Metalwork on site','Trabajo de soldadura en obra'],
    ['landscaping','journal-20261101/sod-2.webp','Fresh sod laid by EBC','Césped instalado por EBC'],
    ['concrete','journal-20261117/extension-after-front.webp','Driveway extension from the street','Vista frontal de una ampliación de entrada'],
    ['walls','journal-20261108/poolside-wall-finished.webp','Retaining wall beside a swimming pool','Muro de contención junto a una piscina'],
    ['decks','journal-20261117/deck-connection-deck.webp','Deck and access connection','Terraza y conexión de acceso'],
    ['welding','welding-after-dark.webp','Welding on steel after dark','Soldadura en acero al anochecer'],
    ['concrete','journal-20261109/after-1.webp','Finished driveway and walkways','Entrada y banquetas terminadas'],
    ['concrete','driveways-20261005/driveway-diagonal-joints-wide.webp','California Style driveway with diagonal joints','Entrada California Style con juntas diagonales'],
    ['welding','journal-20261101/welding-2.webp','On-site welding detail','Detalle de soldadura en obra'],
    ['landscaping','journal-20261117/sod-pool-edge.webp','Landscaping along a pool','Paisajismo en el borde de una piscina'],
    ['concrete','project-stories/14-estampado/resultado-03.webp','Stamped concrete finish','Acabado de concreto estampado'],
    ['walls','retaining-walls-20261006/block-wall-lighting-1440.webp','Block wall lighting','Iluminación de un muro de bloque'],
    ['concrete','journal-20261108/slab-finished.webp','Finished concrete slab','Losa de concreto terminada'],
    ['landscaping','journal-20261117/sod-yard.webp','Residential lawn installation','Instalación de un jardín residencial'],
    ['decks','journal-20261101/deck-2.webp','Deck construction detail','Detalle de construcción de terraza'],
    ['concrete','journal-20261101/walkway-3.webp','Residential concrete walkway','Banqueta residencial de concreto'],
    ['welding','journal-20261101/welding-3.webp','Field welding work','Soldadura en campo'],
    ['walls','retaining-walls-20261006/curved-wall-detail.webp','Curved retaining wall detail','Detalle del muro de contención curvo'],
    ['concrete','journal-20261101/driveway-3.webp','Concrete driveway joint pattern','Diseño de juntas en una entrada de concreto'],
    ['welding','welding-arc-close.webp','Close-up of the arc at a steel joint','Detalle del arco en una unión de acero'],
    ['landscaping','journal-20261117/sod-lawn.webp','Newly installed lawn','Césped recién instalado'],
    ['decks','journal-20261101/deck-3.webp','Another view of the residential deck','Otra vista de la terraza residencial'],
    ['concrete','project-stories/12-banqueta-escalones/resultado-02.webp','Walkway and steps','Banqueta y escalones de concreto']
  ];
  const symbol = direction => '<span class="eg-chevron eg-' + direction + '" aria-hidden="true"></span>';
  let section, popup, cleanup, spanish = false, category = 'all', scene = 0, limit = 9, viewed = 0, focusOrigin;
  const say = (en, es) => spanish ? es : en;
  const filtered = () => category === 'all' ? works : works.filter(work => work[0] === category);
  const label = pair => pair[spanish ? 3 : 2];

  function pairMarkup() {
    const pair = pairs[scene];
    return '<h3 class="eg-scene-title" aria-live="polite">' + label(pair) + '</h3>' +
      '<div class="eg-compare" style="--split:50%"><img loading="lazy" src="' + image(pair[1]) +
      '" alt="' + say('After','Después') + ' · ' + label(pair) + '"><img class="eg-before-image" loading="lazy" src="' +
      image(pair[0]) + '" alt="' + say('Before','Antes') + ' · ' + label(pair) + '">' +
      '<span class="eg-label eg-before">' + say('Before','Antes') + '</span><span class="eg-label eg-after">' +
      say('After','Después') + '</span><span class="eg-divider"><span class="eg-grip">' + symbol('prev') + symbol('next') +
      '</span></span><input type="range" class="eg-range" aria-label="' + say('Drag to compare before and after','Desliza para comparar el antes y el después') +
      '" min="0" max="100" value="50"></div>';
  }
  function dots(active, count, name) {
    return Array.from({length:count},(_,i) => '<button type="button" data-eg-' + name + '="' + i + '" aria-label="' +
      (name === 'scene' ? label(pairs[i]) : say('Photo ','Foto ') + (i+1)) + '" aria-pressed="' + (i === active) +
      '"><span></span></button>').join('');
  }
  function filterMarkup() {
    return Object.entries(categories).map(([key, text]) => '<button type="button" data-eg-filter="' + key +
      '" aria-pressed="' + (category === key) + '">' + text[spanish ? 1 : 0] + '</button>').join('');
  }
  function gridMarkup() {
    return filtered().slice(0,limit).map((work,i) => '<button class="eg-tile" type="button" data-eg-open="' + i +
      '" aria-label="' + label(work) + '"><img loading="lazy" decoding="async" alt="" src="' + image(work[1]) + '"></button>').join('');
  }
  function moreMarkup() {
    const total = filtered().length;
    if(total <= 9) return '';
    const remaining = Math.min(9,total-limit);
    return '<button type="button" data-eg-more>' + (remaining <= 0 ? say('See less','Ver menos') :
      say('See more','Ver más') + ' (+' + remaining + ')') + '</button>';
  }
  function html(isSpanish) {
    spanish = Boolean(isSpanish);
    return '<section id="projects" class="eg-projects" aria-labelledby="eg-title"><div class="eg-wrap">' +
      '<div class="eg-heading"><p>' + say('Before &amp; after','Antes y después') + '</p><h2 id="eg-title">' +
      say('See how our projects take shape','Así cambian los espacios con EBC') + '</h2></div>' +
      '<div class="eg-showcase"><div class="eg-scenes"><div class="eg-pair">' + pairMarkup() + '</div>' +
      '<div class="eg-carousel"><button class="eg-round" type="button" data-eg-move="-1" aria-label="' +
      say('Previous project','Proyecto anterior') + '">' + symbol('prev') + '</button><div class="eg-dots eg-scene-dots">' + dots(scene,pairs.length,'scene') +
      '</div><button class="eg-round" type="button" data-eg-move="1" aria-label="' + say('Next project','Siguiente proyecto') +
      '">' + symbol('next') + '</button></div></div><a class="eg-social" href="' + social +
      '" target="_blank" rel="noopener noreferrer"><svg class="eg-social-mark" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5h1.8V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.2 1.5-4.2 4.3V10H8.4v3h2.6v8z"/></svg>' +
      say('More projects on Edgar’s Facebook','Más proyectos en el Facebook de Edgar') + '</a></div>' +
      '<div class="eg-collection" id="project-gallery"><h3>' + say('Project gallery','Galería de proyectos') +
      '</h3><div class="eg-filters" role="group" aria-label="' + say('Filter by service','Filtrar por servicio') + '">' +
      filterMarkup() + '</div><div class="eg-grid">' + gridMarkup() + '</div><div class="eg-more">' + moreMarkup() + '</div></div>' +
      '</div><dialog class="eg-viewer" aria-label="' + say('Project photos','Fotos de proyectos') +
      '"><div class="eg-stage"><button class="eg-close" type="button" data-eg-close aria-label="' + say('Close','Cerrar') +
      '"><span aria-hidden="true">×</span></button><button type="button" class="eg-back" data-eg-step="-1" aria-label="' +
      say('Previous photo','Foto anterior') + '">' + symbol('prev') + '</button><img alt=""><button type="button" class="eg-forward" data-eg-step="1" aria-label="' +
      say('Next photo','Siguiente foto') + '">' + symbol('next') +
      '</button><div class="eg-view-footer"><span class="eg-view-caption" aria-live="polite"></span><div class="eg-dots eg-light-dots"></div></div></div></dialog></section>';
  }
  function refreshGrid() {
    section.querySelector('.eg-grid').innerHTML = gridMarkup();
    section.querySelector('.eg-more').innerHTML = moreMarkup();
    section.querySelectorAll('[data-eg-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.egFilter === category)));
  }
  function changeScene(index) {
    scene = (index + pairs.length) % pairs.length;
    section.querySelector('.eg-pair').innerHTML = pairMarkup();
    section.querySelectorAll('[data-eg-scene]').forEach((b,i) => b.setAttribute('aria-pressed',String(i === scene)));
  }
  function select(key, scroll = true) {
    if (!Object.hasOwn(categories,key)) return false;
    category = key;
    limit = 9;
    if (section?.isConnected) {
      refreshGrid();
      if (scroll) section.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
    }
    return true;
  }
  function showPhoto(index) {
    const list = filtered();
    viewed = (index + list.length) % list.length;
    const item = list[viewed];
    const img = popup.querySelector('img');
    img.src = image(item[1]);
    img.alt = label(item);
    popup.querySelector('.eg-view-caption').textContent = label(item) + ' · ' + (viewed+1) + ' / ' + list.length;
    const strip = popup.querySelector('.eg-light-dots');
    if (strip.children.length !== list.length) strip.innerHTML = dots(viewed,list.length,'photo');
    strip.querySelectorAll('button').forEach((b,i) => b.setAttribute('aria-pressed',String(i === viewed)));
    const active = strip.children[viewed];
    if (active) strip.scrollLeft = active.offsetLeft - strip.offsetLeft - strip.clientWidth/2 + active.offsetWidth/2;
  }
  function mount(root, isSpanish) {
    if (cleanup) cleanup.abort();
    document.documentElement.classList.remove('eg-open');
    section = root.matches?.('.eg-projects') ? root : root.querySelector('.eg-projects');
    if (!section) return;
    spanish = Boolean(isSpanish);
    cleanup = new AbortController();
    const options = {signal:cleanup.signal};
    popup = section.querySelector('.eg-viewer');
    section.addEventListener('click', event => {
      const btn = event.target.closest('button');
      if (!btn) { if (event.target.matches('.eg-stage,.eg-viewer')) popup.close(); return; }
      const d = btn.dataset;
      if ('egScene' in d || 'egMove' in d) changeScene('egScene' in d ? +d.egScene : scene + Number(d.egMove));
      else if ('egFilter' in d) select(d.egFilter,false);
      else if ('egMore' in d) {
        const shrinking = limit >= filtered().length;
        const firstNew = limit;
        limit = shrinking ? 9 : limit+9;
        refreshGrid();
        if (shrinking) section.querySelector('[data-eg-more]').focus();
        else section.querySelector('[data-eg-open="' + firstNew + '"]')?.focus({preventScroll:true});
      } else if ('egOpen' in d) {
        focusOrigin = btn;
        showPhoto(+d.egOpen);
        popup.showModal();
        document.documentElement.classList.add('eg-open');
        popup.querySelector('[data-eg-close]').focus();
      } else if ('egClose' in d) popup.close();
      else if ('egPhoto' in d || 'egStep' in d) showPhoto('egPhoto' in d ? +d.egPhoto : viewed + Number(d.egStep));
    },options);
    section.addEventListener('input', event => {
      if (event.target.matches('.eg-range')) window.EBCLayout.updateComparison(event.target);
    },options);
    popup.addEventListener('close', () => {
      document.documentElement.classList.remove('eg-open');
      focusOrigin?.focus({preventScroll:true});
    },options);
    popup.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault();
        showPhoto(viewed + (event.key === 'ArrowLeft' ? -1 : 1));
      }
    },options);
    let swipeStart;
    const surface = popup.querySelector('.eg-stage');
    surface.addEventListener('touchstart',event => {
      swipeStart = event.target.closest('button,.eg-view-footer') || event.touches.length !== 1 ? null :
        [event.touches[0].clientX,event.touches[0].clientY];
    },{...options,passive:true});
    surface.addEventListener('touchend',event => {
      if (!swipeStart) return;
      const dx=event.changedTouches[0].clientX - swipeStart[0], dy=event.changedTouches[0].clientY - swipeStart[1];
      swipeStart=null;
      if (Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.5) showPhoto(viewed+(dx < 0 ? 1 : -1));
    },{...options,passive:true});
  }
  window.EBCGallery = {html, mount, select};
})();

(() => {
  'use strict';

  const photos = [
  [
    {
      "local": "featured-04-acceso-california-resultado-07.webp",
      "en": "Concrete beside the home",
      "es": "Diseño del concreto junto a la vivienda",
      "before": false
    },
    {
      "local": "featured-04-acceso-california-resultado-08.webp",
      "en": "Full route from an elevated position",
      "es": "Recorrido completo desde una posición elevada",
      "before": false
    },
    {
      "local": "featured-04-acceso-california-resultado-09.webp",
      "en": "Full view toward the home",
      "es": "Vista completa hacia la vivienda",
      "before": false
    },
    {
      "local": "featured-04-acceso-california-resultado-10.webp",
      "en": "View from the opposite end",
      "es": "Vista desde el extremo opuesto",
      "before": false
    },
    {
      "local": "featured-04-acceso-california-antes-01.webp",
      "en": "Wide view before the pour",
      "es": "Vista amplia antes del colado",
      "before": true
    },
    {
      "local": "featured-04-acceso-california-antes-02.webp",
      "en": "Curved layout in front of the home",
      "es": "Forma curva frente a la vivienda",
      "before": true
    },
    {
      "local": "featured-04-acceso-california-antes-03.webp",
      "en": "Full route before the pour",
      "es": "Recorrido completo antes del colado",
      "before": true
    }
  ],
  [
    {
      "local": "featured-03-patio-diamante-resultado-07.webp",
      "en": "Full front view",
      "es": "Vista frontal completa",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-resultado-08.webp",
      "en": "Right side and steps",
      "es": "Mitad derecha y escalera",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-resultado-09.webp",
      "en": "Along the length of the patio",
      "es": "Vista longitudinal del patio",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-resultado-10.webp",
      "en": "View from above",
      "es": "Vista desde arriba",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-resultado-11.webp",
      "en": "Side connection beside the steps",
      "es": "Conexión lateral junto a las escaleras",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-resultado-12.webp",
      "en": "Entrance landing",
      "es": "Descanso de acceso",
      "before": false
    },
    {
      "local": "featured-03-patio-diamante-antes-01.webp",
      "en": "Area before the patio",
      "es": "Área previa al patio",
      "before": true
    }
  ],
  [
    {
      "local": "featured-02-patio-gris-resultado-07.webp",
      "en": "View from the opposite side",
      "es": "Vista desde el lado opuesto",
      "before": false
    },
    {
      "local": "featured-02-patio-gris-resultado-08.webp",
      "en": "Connection to the existing patio",
      "es": "Conexión con el patio existente",
      "before": false
    },
    {
      "local": "featured-02-patio-gris-resultado-09.webp",
      "en": "Front of the seating area",
      "es": "Frente del área de estar",
      "before": false
    },
    {
      "local": "featured-02-patio-gris-resultado-10.webp",
      "en": "Strip beside the garage",
      "es": "Franja junto al garaje",
      "before": false
    },
    {
      "local": "featured-02-patio-gris-antes-01.webp",
      "en": "View from the tree",
      "es": "Vista desde el árbol",
      "before": true
    },
    {
      "local": "featured-02-patio-gris-antes-02.webp",
      "en": "Area in front of the seating",
      "es": "Área frente al mobiliario",
      "before": true
    }
  ]
];
  const projects = [
    {
      slug: 'california-driveway',
      title: ['California Style driveway', 'Entrada California Style'],
      type: ['Residential concrete', 'Concreto residencial'],
      intro: ['A curved concrete drive follows the front of the home. The joint layout carries the eye through the turn.', 'La entrada de concreto sigue la curva frente a la casa. El trazo de las juntas acompaña el giro.'],
      detail: ['Three views taken before the pour trace the driveway’s path. The finished photographs show the curve from both ends and from above.', 'Tres vistas antes del colado muestran el recorrido de la entrada. En las fotos finales puedes seguir la curva desde ambos extremos y desde arriba.']
    },
    {
      slug: 'diamond-patio',
      title: ['California Style diamond patio', 'Patio California Style con juntas en diamante'],
      type: ['Custom concrete patio', 'Patio de concreto personalizado'],
      intro: ['Diagonal joints give this patio its diamond pattern. Concrete landings connect the surface to the steps.', 'Las juntas diagonales forman diamantes en el patio. Los descansos de concreto conectan la superficie con los escalones.'],
      detail: ['The front, side and overhead views show how the lines run across the patio. Look closer at the entrance landing and the connection beside the steps.', 'Las vistas de frente, de lado y desde arriba muestran cómo cruzan las juntas por el patio. Puedes ver de cerca el descanso de acceso y la conexión junto a los escalones.']
    },
    {
      slug: 'patio-extension',
      title: ['Patio extension', 'Ampliación de patio'],
      type: ['Outdoor concrete', 'Concreto para exteriores'],
      intro: ['New concrete connects to the existing patio and opens up space in front of the seating area.', 'El concreto nuevo se une al patio existente y amplía el espacio frente al área de estar.'],
      detail: ['The photos follow the extension from the seating area to the strip beside the garage. Two earlier views show the original layout.', 'Las fotos recorren la ampliación desde el área de estar hasta la franja junto al garaje. Dos vistas previas muestran cómo estaba el espacio al inicio.']
    }
  ];

  let selected = 0;
  const tr = (es, en, sp) => es ? sp : en;
  const at = (array, es) => array[es ? 1 : 0];
  const photoUrl = (name) => window.ebcPhoto ? window.ebcPhoto(name) : 'photos/' + name;
  const link = project => window.ebcPageHref(window.ebcFindPage('work/'+project.slug));
  const indexOf = (slug) => projects.findIndex(p => p.slug === slug);
  const wrap = (num, size) => (num % size + size) % size;
  const svg = (path) => '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
  const left = svg('m14 6-6 6 6 6'), right = svg('m10 6 6 6-6 6'), close = svg('m6 6 12 12M18 6 6 18');
  const caption = (image, es) => tr(es, image.en, image.es);
  const alt = (image, es) => image.before ? tr(es,'Before · ','Antes · ') + caption(image,es) : caption(image,es);
  const showNav = (es) => '<div class="ef-arrows"><button data-ef-dir="-1" type="button" aria-label="'+tr(es,'Previous project','Proyecto anterior')+'">'+left+'</button><button data-ef-dir="1" type="button" aria-label="'+tr(es,'Next project','Siguiente proyecto')+'">'+right+'</button></div>';

  function gallery(images, es, limit) {
    return '<div class="ef-thumbs">'+images.slice(0,limit).map((image,i) =>
      '<button class="ef-thumb" data-ef-photo="'+i+'" type="button" aria-label="'+tr(es,'Enlarge photo','Ampliar foto')+' '+(i+1)+': '+alt(image,es)+'"><img loading="lazy" decoding="async" src="'+photoUrl(image.local)+'" alt="'+alt(image,es)+'"></button>'
    ).join('')+'</div>';
  }

  function panel(index, es) {
    const p=projects[index], images=photos[index];
    return '<div class="ef-summary"><a class="ef-cover" href="'+link(p)+'" aria-label="'+tr(es,'View project','Ver proyecto')+': '+at(p.title,es)+'"><img loading="lazy" src="'+photoUrl(images[0].local)+'" alt="'+alt(images[0],es)+'"></a><div class="ef-copy"><p class="ef-eyebrow">'+at(p.type,es)+'</p><h3><a href="'+link(p)+'">'+at(p.title,es)+'</a></h3><p class="ef-meta">'+tr(es,'EBC Construction LLC','EBC Construction LLC')+'</p><p>'+at(p.intro,es)+'</p>'+showNav(es)+'</div></div>'+
      gallery(images,es,6)+'<div class="ef-more"><a class="ef-pill" href="'+link(p)+'">'+tr(es,'View full project','Ver proyecto completo')+' '+right+'</a></div>';
  }

  function html(es) {
    return '<section class="ebc-featured" id="featured-projects" aria-labelledby="ef-section-title"><div class="ef-wrap"><header class="ef-heading"><p class="ef-eyebrow">'+tr(es,'Featured projects','Proyectos destacados')+'</p><h2 id="ef-section-title">'+tr(es,'A closer look at our work','Conoce nuestras obras de cerca')+'</h2></header><div class="ef-tabs" role="group" aria-label="'+tr(es,'Choose a project','Elige un proyecto')+'">'+
      projects.map((p,i)=>'<button type="button" data-ef-tab="'+i+'" aria-pressed="'+(i===selected)+'">'+at(p.title,es)+'</button>').join('')+
      '</div><div class="ef-panel">'+panel(selected,es)+'</div></div></section>';
  }

  function openPhoto(images, start, es, trigger) {
    let current=start, firstTouch;
    const modal=document.createElement('dialog');
    modal.className='ef-lightbox';
    modal.setAttribute('aria-label',tr(es,'Project photos','Fotos del proyecto'));
    modal.innerHTML='<button type="button" class="ef-close" aria-label="'+tr(es,'Close','Cerrar')+'">'+close+'</button><button type="button" class="ef-prev" aria-label="'+tr(es,'Previous photo','Foto anterior')+'">'+left+'</button><figure><img alt=""><figcaption aria-live="polite"></figcaption></figure><button type="button" class="ef-next" aria-label="'+tr(es,'Next photo','Siguiente foto')+'">'+right+'</button>';
    function show(index) {
      current=wrap(index,images.length);
      const img=modal.querySelector('img');
      img.src=photoUrl(images[current].local);
      img.alt=alt(images[current],es);
      modal.querySelector('figcaption').textContent=(current+1)+' / '+images.length+' · '+img.alt;
    }
    modal.addEventListener('click',event=>{
      if (event.target===modal || event.target.closest('.ef-close')) modal.close();
      else if (event.target.closest('.ef-prev')) show(current-1);
      else if (event.target.closest('.ef-next')) show(current+1);
    });
    modal.addEventListener('keydown',event=>{
      if (['ArrowRight','ArrowLeft'].includes(event.key)) {event.preventDefault();show(current+(event.key==='ArrowRight'?1:-1));}
    });
    modal.addEventListener('touchstart',event=>{firstTouch=event.changedTouches[0].clientX;},{passive:true});
    modal.addEventListener('touchend',event=>{
      const dist=event.changedTouches[0].clientX-firstTouch;
      if(Math.abs(dist)>50) show(current+(dist<0?1:-1));
    },{passive:true});
    const leave=()=>modal.close();
    window.addEventListener('hashchange',leave,{once:true});
    modal.addEventListener('close',()=>{
      window.removeEventListener('hashchange',leave);
      modal.remove();
      if(trigger.isConnected) trigger.focus({preventScroll:true});
    },{once:true});
    document.body.append(modal);
    show(current);
    modal.showModal();
  }

  function detail(slug, es) {
    const i=indexOf(slug);
    if(i===-1) return '<section class="ef-detail"><div class="ef-wrap"><h1>'+tr(es,'Project unavailable','Proyecto no disponible')+'</h1><a href="#featured-projects">'+tr(es,'All projects','Todos los proyectos')+'</a></div></section>';
    selected=i;
    const p=projects[i], images=photos[i];
    const prev=projects[wrap(i-1,projects.length)], next=projects[wrap(i+1,projects.length)];
    return '<article class="ef-detail" data-ef-detail><div class="ef-wrap"><a class="ef-back" href="#featured-projects">'+left+' '+tr(es,'All projects','Todos los proyectos')+'</a><div class="ef-summary"><div class="ef-cover"><img src="'+photoUrl(images[0].local)+'" alt="'+alt(images[0],es)+'"></div><div class="ef-copy"><p class="ef-eyebrow">'+at(p.type,es)+'</p><h1>'+at(p.title,es)+'</h1><p>'+at(p.intro,es)+'</p><p>'+at(p.detail,es)+'</p><a class="ef-pill" href="#contact">'+tr(es,'Request a free estimate','Solicitar un estimado gratis')+'</a></div></div><h2 class="ef-gallery-title">'+tr(es,'Project gallery','Galería de la obra')+'</h2>'+gallery(images,es,images.length)+'<nav class="ef-adjacent" aria-label="'+tr(es,'More featured projects','Más proyectos destacados')+'"><a href="'+link(prev)+'">'+left+'<span><small>'+tr(es,'Previous project','Proyecto anterior')+'</small>'+at(prev.title,es)+'</span></a><a href="'+link(next)+'"><span><small>'+tr(es,'Next project','Siguiente proyecto')+'</small>'+at(next.title,es)+'</span>'+right+'</a></nav></div></article>';
  }

  function findRoot(root,selector) {
    return root.matches?.(selector) ? root : root.querySelector(selector);
  }
  function mount(root, es) {
    const section=findRoot(root,'.ebc-featured');
    if(!section || section.dataset.efReady) return;
    section.dataset.efReady='1';
    section.addEventListener('click',event=>{
      const control=event.target.closest('button');
      if(!control) return;
      if(control.hasAttribute('data-ef-photo')) return openPhoto(photos[selected],Number(control.dataset.efPhoto),es,control);
      if(!control.hasAttribute('data-ef-tab')&&!control.hasAttribute('data-ef-dir')) return;
      const direction=control.dataset.efDir;
      selected=direction ? wrap(selected+Number(direction),projects.length) : Number(control.dataset.efTab);
      section.querySelectorAll('[data-ef-tab]').forEach((btn,i)=>btn.setAttribute('aria-pressed',String(i===selected)));
      section.querySelector('.ef-panel').innerHTML=panel(selected,es);
      if(direction) section.querySelector('[data-ef-dir="'+direction+'"]').focus({preventScroll:true});
    });
  }
  function mountDetail(root,es,slug) {
    const section=findRoot(root,'[data-ef-detail]');
    const i=indexOf(slug);
    if(!section || section.dataset.efReady || i<0) return;
    section.dataset.efReady='1';
    section.addEventListener('click',event=>{
      const control=event.target.closest('button[data-ef-photo]');
      if(control) openPhoto(photos[i],Number(control.dataset.efPhoto),es,control);
    });
  }
  window.EBCFeatured={html,mount,detail,mountDetail};
})();

(() => {
  'use strict';
  const email = 'ebcconstructionllcsc@gmail.com';
  const leadUrl = 'https://tcjtodjxxszhhmsvqtge.supabase.co/functions/v1/submit-website-lead';
  const services = [
    ['driveway', 'Driveway or extension', 'Entrada vehicular o ampliación', 'Concrete / Concreto'],
    ['concrete', 'Concrete work', 'Trabajo de concreto', 'Concrete / Concreto'],
    ['walkway', 'Walkways or steps', 'Banquetas o escalones', 'Concrete / Concreto'],
    ['patio', 'Concrete patio', 'Patio de concreto', 'Concrete / Concreto'],
    ['slab', 'Concrete slab', 'Losa de concreto', 'Concrete / Concreto'],
    ['pavers', 'Pavers', 'Adoquines', 'Pavers / Adoquines'],
    ['landscaping', 'Landscaping', 'Paisajismo', 'Landscaping / Paisajismo'],
    ['grading', 'Grading & excavation', 'Nivelación y excavación', 'Grading & Excavation / Nivelación y Excavación'],
    ['porch', 'Porches & decks', 'Porches y terrazas', 'Porches & Decks / Porches y terrazas'],
    ['remodeling', 'Light remodeling', 'Remodelación ligera', 'Light remodeling / Remodelación ligera'],
    ['welding', 'Welding', 'Soldadura', 'Welding / Soldadura'],
    ['other', 'Other / not sure yet', 'Otro / aún no estoy seguro', 'Not sure / No estoy seguro']
  ];
  const live = {form:null, spanish:false, phase:'idle', reference:''};
  const symbols = {
    send:'<path d="m22 2-7 20-4-9-9-4 20-7ZM11 13 22 2"/>',
    phone:'<path d="m7 3 2 5-2 2a15 15 0 0 0 7 7l2-2 5 2v3a2 2 0 0 1-2 2A20 20 0 0 1 2 5a2 2 0 0 1 2-2h3Z"/>',
    email:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    facebook:'<path d="M14.5 21v-8h2.6l.4-3h-3V8.2c0-.9.3-1.5 1.5-1.5h1.8V4.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.2 1.5-4.2 4.3V10H8.4v3h2.6v8" fill="currentColor" stroke="none"/>',
    map:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  const icon = key => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+symbols[key]+'</svg>';
  const tr = (es, en, sp) => es ? sp : en;
  function html(es) {
    const t = (en, sp) => tr(es, en, sp);
    const input = (en, sp, name, attrs) => '<label class="ec-field"><span>'+t(en,sp)+'</span><input name="'+name+'" '+attrs+'></label>';
    const field = (name, en, sp, attrs) => input(en, sp, name, attrs+' placeholder="'+t(en,sp)+'"');
    return `<section id="contact" class="ec-contact" aria-labelledby="ec-contact-heading">
      <div class="ec-contact-inner"><div class="ec-contact-intro">
        <p>${t('Free estimate','Estimado gratis')}</p>
        <h2 id="ec-contact-heading">${t('Tell Edgar about your project','Cuéntale a Edgar sobre tu proyecto')}</h2>
      </div><div class="ec-contact-layout">
        <form id="estimate-form" class="ec-estimate-form" method="post" action="${leadUrl}" enctype="multipart/form-data">
          ${field('name','Full name','Nombre completo','autocomplete="name" maxlength="120" required')}
          <div class="ec-field-pair">
            ${input('Phone number','Teléfono','phone','type="tel" autocomplete="tel" minlength="7" maxlength="30" placeholder="(864) 555-0123" required')}
            ${input('Email (optional)','Correo (opcional)','email','type="email" autocomplete="email" maxlength="254" placeholder="you@example.com"')}
          </div>
          <label class="ec-field"><span>${t('Project type','Tipo de proyecto')}</span><select required name="service">
            <option value="">${t('Select a project type','Selecciona el tipo de proyecto')}</option>
            ${services.map(([id,en,sp])=>'<option value="'+id+'">'+t(en,sp)+'</option>').join('')}
          </select></label>
          ${input('Project location','Ubicación del proyecto','location','required maxlength="180" placeholder="'+t('City or ZIP code','Ciudad o código postal')+'"')}
          <label class="ec-field"><span>${t('Project description (optional)','Descripción del proyecto (opcional)')}</span><textarea name="description" rows="3" maxlength="4000" placeholder="${t('What would you like to build?','¿Qué te gustaría construir?')}"></textarea></label>
          <details class="ec-contact-extras"><summary>${t('Add photos, address or measurements','Agregar fotos, dirección o medidas')}</summary>
            <div>${field('address','Street address','Dirección de la obra','autocomplete="street-address" maxlength="110"')}
            ${field('measurements','Approximate measurements','Medidas aproximadas','maxlength="250"')}
            <label class="ec-field"><span>${t('Project photos · up to 8','Fotos del proyecto · hasta 8')}</span><input name="photos" type="file" multiple accept="image/jpeg,image/png,image/webp,image/heic,image/heif,image/avif"></label></div>
          </details>
          <div class="ec-contact-website" aria-hidden="true"><label>Website<input name="company_website" tabindex="-1" autocomplete="off"></label></div>
          <label class="ec-consent"><input name="consent" type="checkbox" required><span>${t('EBC may contact me about this estimate.','Acepto que EBC me contacte sobre este estimado.')}</span></label>
          <div class="ec-contact-actions"><button type="submit">${icon('send')}${t('Request estimate','Pedir estimado')}</button><a data-action="call_click" href="tel:+18644502954">${icon('phone')}${t('Call Edgar','Llamar a Edgar')}</a></div>
          <output class="ec-contact-status" role="status" aria-live="polite"></output>
          <a class="ec-detail-link" href="./estimate-request.html#estimate-form">${t('Open the detailed estimate form', 'Abrir el formulario detallado')}</a>
        </form>
        <div class="ec-area-map"><iframe loading="lazy" title="${t('EBC service area around Greer, South Carolina','Zona de servicio de EBC alrededor de Greer, Carolina del Sur')}" src="https://www.openstreetmap.org/export/embed.html?bbox=-83.15%2C34.30%2C-81.35%2C35.20&amp;layer=mapnik&amp;marker=34.9387%2C-82.2271" referrerpolicy="no-referrer"></iframe>
        <a class="ec-map-link" href="https://www.openstreetmap.org/?mlat=34.9387&amp;mlon=-82.2271#map=10/34.9387/-82.2271" target="_blank" rel="noopener">${icon('map')}${t('View service area · Greer, SC','Ver área de servicio · Greer, SC')}</a></div>
      </div></div>
    </section>`;
  }

  function footer(es) {
    const t = (en,sp) => tr(es,en,sp);
    const pages = [['home','Home','Inicio'],['about','About','Nosotros'],['services','Services','Servicios'],['projects','Projects','Proyectos'],['contact','Contact','Contacto']];
    const social = [
      ['facebook','Facebook · EBC Construction LLC','https://www.facebook.com/61590457384469/'],
      ['facebook','Facebook · Edgar Aguilar','https://www.facebook.com/EdgarAguilarEBC/'],
      ['map',t('Google Business · EBC reviews','Google Business · Reseñas de EBC'),'https://share.google/P5Stj2gMsbNpfhz1F']
    ];
    return `<footer class="ec-footer"><div class="ec-footer-inner"><div class="ec-footer-cols">
      <a class="ec-footer-brand" href="#home" aria-label="${t('EBC Construction LLC home','Inicio de EBC Construction LLC')}"><img alt="EBC Construction LLC" src="${window.ebcPhoto('logo.png')}" loading="lazy"></a>
      <div><h3>${t('Navigation','Navegación')}</h3><nav aria-label="${t('Footer navigation','Navegación del pie de página')}">${pages.map(([id,en,sp])=>'<a href="#'+id+'">'+t(en,sp)+'</a>').join('')}</nav></div>
      <div><h3>${t('Contact','Contacto')}</h3><div class="ec-foot-contact"><a data-action="call_click" href="tel:+18644502954">${icon('phone')}<span>Edgar · ${t('Owner','Propietario')}<br>(864) 450-2954</span></a><a data-action="call_click" href="tel:+17165315503">${icon('phone')}<span>Jarret · ${t('Sales','Ventas')}<br>(716) 531-5503</span></a><a href="mailto:${email}">${icon('email')}${email}</a></div></div>
      <div><h3>${t('Social','Redes')}</h3><div class="ec-foot-social">${social.map(([key,name,url])=>'<a href="'+url+'" aria-label="'+name+'" title="'+name+'" target="_blank" rel="noopener">'+icon(key)+'</a>').join('')}</div></div>
    </div><div class="ec-foot-bottom">© 2026 EBC Construction LLC. ${t('All rights reserved.','Todos los derechos reservados.')} <a href="./estimate-request.html#estimate-form">${t('Detailed estimate form','Formulario detallado')}</a></div></div></footer>`;
  }

  function present() {
    const form = live.form;
    if (!form) return;
    const t = (en,sp) => tr(live.spanish,en,sp);
    const messages = {
      idle: '', sending:t('Sending your request…','Enviando tu solicitud…'),
      confirmed:t('Request received. Your reference is ','Solicitud recibida. Tu folio es ')+live.reference+'.',
      failed:t('Delivery could not be confirmed. Call or text Edgar at (864) 450-2954.','No se pudo confirmar la entrega. Llama o escribe a Edgar al (864) 450-2954.'),
      recorded:t('Request saved. Your reference is ','Solicitud guardada. Tu folio es ')+live.reference+t('. Call or text Edgar to confirm the notification.','. Llama o manda un mensaje a Edgar para confirmar el aviso.'),
      photos:t('Choose up to 8 photos of 15 MB each.','Elige hasta 8 fotos de máximo 15 MB cada una.')
    };
    form.querySelector('output').textContent=messages[live.phase];
    form.querySelector('button[type="submit"]').disabled = ['sending','confirmed','recorded'].includes(live.phase);
    form.setAttribute('aria-busy',String(live.phase==='sending'));
  }

  function mount(root, es) {
    const form=root.matches?.('.ec-estimate-form') ? root : root.querySelector('.ec-estimate-form');
    if (!form) return;
    if(live.form && live.form!==form) {
      // Keep the original file input so a language switch preserves iOS selections.
      for(const field of form.querySelectorAll('[name]')) {
        const prior = live.form.elements.namedItem(field.name);
        if (!prior) continue;
        if(field.type==='file') field.replaceWith(prior);
        else if(field.type==='checkbox') field.checked=prior.checked;
        else field.value=prior.value;
      }
      form.querySelector('details').open=live.form.querySelector('details').open;
    }
    if (!live.form) {
      const query=new URLSearchParams(location.search), catalog=window.EBCPageCatalog.pages;
      const interest=query.get('interest'), area=query.get('area'), project=query.get('project');
      const preset={excavation:'grading',sitework:'grading','concrete-driveways':'driveway','driveway-extensions':'driveway','concrete-patios':'patio','california-style-patios':'patio','concrete-slabs':'slab','concrete-walkways':'walkway','concrete-steps':'walkway','sod-installation':'landscaping','porches-decks':'porch','grading-excavation':'grading','remodeling-light':'remodeling'};
      const selection=preset[interest]||preset[query.get('service')]||query.get('service');
      if(services.some(item=>item[0]===selection))form.elements.service.value=selection;
      if(Object.hasOwn(catalog,area)&&['county','city','state'].includes(catalog[area].kind))
        form.elements.location.value=catalog[area].title[Number(es)].replace(/^(Your project in |Tu proyecto en (el condado de )?)/i,'').replace(/\.$/,'');
      const locationName = (query.get('location') || '').trim().slice(0, 180);
      const region = query.get('region');
      if (locationName) form.elements.location.value = region && Object.hasOwn(window.EBCAreaStates || {}, region)
        ? (locationName + ', ' + region).slice(0, 180) : locationName;
      const chosen=(Object.hasOwn(catalog,interest)&&catalog[interest])||(Object.hasOwn(catalog,'project-'+project)&&catalog['project-'+project]);
      if(chosen)form.elements.description.value=chosen.title[Number(es)].replace(/\.$/,'');
    }
    const detailed = form.querySelector('.ec-detail-link');
    detailed.search = location.search;
    live.form=form;live.spanish=es;present();
    form.onsubmit=async event => {
      event.preventDefault();
      if(!form.reportValidity() || ['sending','confirmed','recorded'].includes(live.phase)) return;
      const input=new FormData(form);
      const value=key=>String(input.get(key)||'').trim();
      const photos=Array.from(form.elements.photos.files);
      if(photos.length>8 || photos.some(f=>f.size>15*1024*1024)) {live.phase='photos';present();return;}
      const service=services.find(item=>item[0]===value('service'));
      if(!service) return;
      const bits=[service[es?2:1]+' · '+value('location'),value('description'),value('measurements')].filter(Boolean);
      const fields={name:value('name'),phone:value('phone'),email:value('email'),address:[value('address'),value('location')].filter(Boolean).join(', '),
        service:service[3],preferred_timing:'',project:bits.join(' — '),locale:es?'es':'en',consent_to_contact:input.has('consent')?'true':'false',company_website:value('company_website')};
      const body=new FormData();
      for(const [key,entry] of Object.entries(fields)) body.append(key,entry);
      for(const image of photos) body.append('photos',image,image.name);
      live.phase='sending';present();
      const cancel=new AbortController(),timeout=setTimeout(()=>cancel.abort(),90000);
      try{
        const response=await fetch(leadUrl,{method:'POST',body,credentials:'omit',signal:cancel.signal});
        const reply=await response.json();
        if(!response.ok || reply.ok!==true || !reply.reference) throw new Error('unconfirmed');
        live.reference=String(reply.reference);live.phase=reply.emailNotified===false&&!reply.smsNotified?'recorded':'confirmed';
        if(typeof window.gtag==='function')window.gtag('event','generate_lead');
      }catch{live.phase='failed';}
      finally{clearTimeout(timeout);present();}
    };
  }
  window.EBCContact={html,footer,mount};
})();
