window.EBCLayout = (() => {
  const navigation = [
    ['index','Home','Inicio'], ['about','About','Nosotros'], ['services','Services','Servicios'],
    ['projects','Projects','Proyectos'], ['films','Videos','Videos'],
    ['service-areas','Service areas','Cobertura'], ['contact','Contact','Contacto']
  ];
  const catalog = () => window.EBCPageCatalog;
  const pageHref = slug => './' + (slug === 'home' ? 'index' : slug) + '.html';
  function findPage(key) {
    if (!key) return null;
    const cleaned = String(key).replace(/^#|^\/+|\.html$/g,'');
    return Object.hasOwn(catalog().pages,cleaned) ? cleaned : catalog().aliases[key] || catalog().aliases[cleaned] || null;
  }
  function links(es, current) {
    return navigation.map(([slug,en,sp]) =>
      '<a href="'+pageHref(slug)+'"'+(slug===current?' aria-current="page"':'')+'>'+(es?sp:en)+'</a>').join('');
  }
  const t = (es,en,sp) => es ? sp : en;
  function hero(es) {
    return '<section id="home" class="shell-hero" aria-label="EBC Construction">'+EBCCinema.background(es)+
      '<div class="hero-shade"></div><div class="hero-text"><h1>'+t(es,'California Style Concrete','Concreto California Style')+
      '</h1><p>'+t(es,'Driveways, patios and outdoor spaces in Upstate South Carolina.','Entradas, patios y espacios exteriores en el norte de Carolina del Sur.')+
      '</p><div class="hero-buttons"><a class="hero-primary" href="#contact">'+t(es,'Get a free estimate','Pide un estimado gratis')+
      '</a><a class="hero-secondary" href="#edgar-film" data-watch-edgar>'+t(es,'▶ Watch Edgar · 0:47','▶ Ver a Edgar · 0:47')+'</a></div></div></section>';
  }
  function allLink(slug,label) {
    return '<div class="shell-more"><a href="'+pageHref(slug)+'">'+label+'</a></div>';
  }
  function home(es) {
    const f=window.EBCSections, cinema=window.EBCCinema;
    return hero(es)+f.about(es)+f.team(es)+cinema.strip('team',es)+f.services(es)+
      allLink('services',t(es,'All services','Todos los servicios'))+cinema.strip('services',es)+f.why(es)+
      cinema.strip('why',es)+EBCGallery.html(es)+EBCFeatured.html(es)+
      allLink('project-stories',t(es,'Browse project albums','Ver los álbumes de obras'))+cinema.strip('projects',es)+
      f.testimonials(es)+cinema.strip('reviews',es)+EBCPages.directory(es)+EBCContact.html(es);
  }
  function estimateHref(page) {
    const base='./contact.html';
    if (['county','city','state'].includes(page.kind)) {
      const location = page.kind === 'county' ? page.county + ' County, ' + page.state : page.title[0];
      return base+'?area='+encodeURIComponent(page.slug)+'&amp;location='+encodeURIComponent(location)+'#estimate-form';
    }
    if (page.kind==='service') {
      const groups={welding:'welding',landscaping:'landscaping','sod-installation':'landscaping',
        'landscaping-pavers':'pavers',pavers:'pavers','porches-decks':'porch','grading-excavation':'grading','remodeling-light':'remodeling'};
      return base+'?service='+(groups[page.slug]||'concrete')+'&amp;interest='+page.slug+'#estimate-form';
    }
    return base+'?interest='+page.slug+'#estimate-form';
  }
  function updateComparison(slider) {
    const figure=slider.closest('.eg-compare,.cp-compare'), value=Number(slider.value);
    figure.style.setProperty('--split',value+'%');
    figure.classList.toggle('hide-before',value<14);
    figure.classList.toggle('hide-after',value>86);
  }
  window.ebcAsset = path => './'+path;
  window.ebcPhoto = name => './photos/'+name;
  window.ebcFindPage = findPage;
  window.ebcPageHref = pageHref;
  window.ebcHomeHref = anchor => './index.html#'+anchor;
  return {links,home,estimateHref,updateComparison};
})();
