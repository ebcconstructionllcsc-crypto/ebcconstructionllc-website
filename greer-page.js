/* Loaded only for the Greer landing page, in the static build and the browser. */
(() => {
  const pages = window.EBCPageCatalog.pages;
  const greer = pages['greer-sc'];
  const project = pages['story-large-diamond-driveway'];

  greer.cover = project.cover;
  greer.photos = project.photos;
  greer.related = ['concrete-driveways', 'concrete-patios', project.slug, ...greer.related.filter(slug => slug !== 'concrete-driveways')];
  greer.intro = [
    'Planning a driveway extension or a backyard patio in Greer? Send Edgar a photo and rough measurements. Ask about the California Style diamond joints shown on this finished driveway.',
    '¿Quieres ampliar tu entrada o hacer un patio de concreto en Greer? Envíale a Edgar una foto y las medidas aproximadas. Pregunta por los cortes en diamante California Style que ves en esta entrada terminada.'
  ];
  greer.heading = ['Concrete Driveways & Patios in Greer, SC', 'Entradas y patios de concreto en Greer, SC'];

  const render = window.EBCPages.render;
  window.EBCPages.render = (slug, es, locationData) => {
    const html = render(slug, es, locationData);
    if (slug !== greer.slug) return html;
    const heading = greer.heading[Number(!!es)].replace(/&/g, '&amp;');
    const button = es ? 'Solicita un estimado gratis' : 'Request a Free Estimate';
    return html
      .replace('<h1>Greer, SC</h1>', '<h1>' + heading + '</h1>')
      .replace(/(<a class="cp-button-primary"[^>]*>)[^<]*/, (_, link) => link + button)
      .replace(/(<img class="cp-cover"[^>]* alt=")"/, (_, image) => image + project.photos[0].alt[Number(!!es)] + '"');
  };
})();
