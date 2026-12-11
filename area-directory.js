(() => {
  'use strict';
  const states = window.EBCAreaStates;
  const catalog = window.EBCPageCatalog.pages;
  const language = (es, en, sp) => es ? sp : en;
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
  const normalize = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const nameOfPlace = name => name.replace(/ (?:city|town|village|borough|municipality|CDP)(?= \(|$)/, '');
  const source = '<a href="https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.2026.html" target="_blank" rel="noopener">U.S. Census Bureau · 2026 Gazetteer</a>';
  const datasets = new Map();
  const views = new Map();
  const localPages = new Map();
  const pageSize = 16;

  for (const page of Object.values(catalog)) {
    if (page.kind === 'city') localPages.set(page.state + ':place:' + page.title[0].replace(/, [A-Z]{2}$/, ''), page.slug);
    if (page.kind === 'county') localPages.set(page.state + ':county:' + page.county + ' County', page.slug);
  }

  function countyInSpanish(name) {
    const suffixes = [
      [' City and Borough', 'Ciudad y distrito de '], [' Census Area', 'Área censal de '],
      [' Planning Region', 'Región de planificación de '], [' Municipality', 'Municipio de '],
      [' Parish', 'Parroquia de '], [' Borough', 'Distrito de '], [' County', 'Condado de '],
      [' city', 'Ciudad independiente de ']
    ];
    const suffix = suffixes.find(([ending]) => name.endsWith(ending));
    return suffix ? suffix[1] + name.slice(0, -suffix[0].length) : name;
  }

  function hub(es) {
    const t = (en, sp) => language(es, en, sp);
    const sorted = Object.values(states);
    const name = state => es ? state.es : state.en;
    sorted.sort((a, b) => name(a).localeCompare(name(b), es ? 'es' : 'en'));
    const usual = sorted.filter(state => !catalog[state.slug].directoryOnly);
    const other = sorted.filter(state => catalog[state.slug].directoryOnly);
    const links = list => list.map(state => '<li data-state-code="' + state.code + '" data-state-name="' + escape(normalize([state.code, state.en, state.es].join(' '))) +
      '"><a href="./' + state.slug + '.html#area-finder"><strong>' + escape(name(state)) + '</strong><small>' + state.counties +
      t(' counties or equivalents · ', ' condados o equivalentes · ') + state.places + t(' communities', ' localidades') + '</small></a></li>').join('');
    const nationwide = '<details class="area-other-states"><summary>' + t('Find a location in another U.S. state','Buscar una ubicación en otro estado de EE. UU.') +
      '</summary><p>' + t('Outside our regular service area, send the project location so Edgar can confirm whether EBC can help.', 'Fuera de nuestra zona habitual, envía la ubicación de tu obra para que Edgar confirme si EBC puede atenderla.') +
      '</p><label class="area-search">' + t('Find a state', 'Buscar estado') + '<input type="search" autocomplete="off" placeholder="' +
      t('State name or abbreviation','Nombre o abreviatura del estado') + '" data-state-search></label><ul class="area-states">' + links(other) +
      '</ul><p data-state-empty hidden>' + t('No states match your search.', 'Ningún estado coincide con tu búsqueda.') + '</p></details>';
    return '<section class="cp-section area-directory" id="area-finder" data-state-index><div class="cp-width"><h2>' + t('Find a city or county', 'Busca una ciudad o un condado') +
      '</h2><p>' + t('Choose the state where the work would take place.', 'Elige el estado donde se haría la obra.') +
      '</p><ul class="area-states">' + links(usual) + '</ul>' + nationwide + '</div></section>';
  }

  function fallback(code, data, es) {
    const t = (en, sp) => language(es, en, sp);
    const group = (title, names) => '<optgroup label="' + title + '">' + names.map(name => '<option>' + escape(name) + '</option>').join('') + '</optgroup>';
    return '<noscript><form class="area-fallback" action="./contact.html#estimate-form" method="get"><input type="hidden" name="region" value="' + code + '"><label>' +
      t('Project location', 'Ubicación de la obra') + '<select name="location" required><option value="">' + t('Select a location', 'Elige una ubicación') + '</option>' +
      group(t('Counties and equivalents', 'Condados y equivalentes'), data.counties) + group(t('Cities and communities', 'Ciudades y localidades'), data.places) +
      '</select></label><button type="submit">' + t('Check availability', 'Consultar disponibilidad') + '</button></form></noscript>';
  }

  function stateFinder(page, es, staticData) {
    const state = states[page.state];
    if (!state) return '';
    const t = (en, sp) => language(es, en, sp);
    const format = n => n.toLocaleString(es ? 'es-US' : 'en-US');
    const scope = t('Search ' + format(state.counties) + ' counties or equivalents and ' + format(state.places) + ' cities and communities.',
      'Busca entre ' + format(state.counties) + ' condados o equivalentes y ' + format(state.places) + ' ciudades y localidades.');
    return '<section class="cp-section area-directory" id="area-finder" data-area-state="' + state.code + '"><div class="cp-width"><h2>' +
      t('Find your project location', 'Busca la ubicación de tu obra') + '</h2><p>' + scope + '</p><div class="area-interactive" hidden><div class="area-filters"><label class="area-search">' +
      t('City, community or county', 'Ciudad, localidad o condado') + '<input type="search" data-area-search autocomplete="off"></label><label class="area-kind">' + t('Show', 'Mostrar') +
      '<select data-area-type><option value="all">' + t('All locations', 'Todas las ubicaciones') + '</option><option value="place">' + t('Cities and communities', 'Ciudades y localidades') +
      '</option><option value="county">' + t('Counties and equivalents', 'Condados y equivalentes') + '</option></select></label></div><p class="area-status" data-area-status role="status"></p>' +
      '<ul class="area-results" data-area-results></ul><button type="button" class="area-more" data-area-more hidden>' + t('Show more', 'Ver más') + '</button></div>' +
      (staticData ? fallback(state.code, staticData, es) : '') + '<p class="area-source">' + source + '</p></div></section>';
  }

  function mountIndex(section) {
    const input = section.querySelector('[data-state-search]');
    if (!input) return;
    const items = Array.from(section.querySelectorAll('.area-other-states [data-state-name]'));
    input.oninput = () => {
      const query = normalize(input.value.trim());
      const code = query.toUpperCase();
      for (const item of items) item.hidden = Object.hasOwn(states, code)
        ? item.dataset.stateCode !== code : !item.dataset.stateName.includes(query);
      section.querySelector('[data-state-empty]').hidden = items.some(item => !item.hidden);
    };
  }

  function readState(code) {
    if (!datasets.has(code)) {
      const request = fetch('./assets/locations/' + code.toLowerCase() + '.json?v=2026')
        .then(response => {
          if (!response.ok) throw new Error('Location data unavailable');
          return response.json();
        }).then(data => {
          const records = (names, kind) => names.map(name => {
            const label = kind === 'place' ? nameOfPlace(name) : name;
            const spanish = kind === 'county' ? countyInSpanish(name) : label;
            return { name, label, spanish, kind, search: normalize(name), alternate: normalize(spanish), short: normalize(label), slug: localPages.get(code + ':' + kind + ':' + label) };
          });
          return [...records(data.counties, 'county'), ...records(data.places, 'place')];
        }).catch(error => { datasets.delete(code); throw error; });
      datasets.set(code, request);
    }
    return datasets.get(code);
  }

  function mountFinder(section, es) {
    const code = section.dataset.areaState;
    if (!states[code]) return;
    const t = (en, sp) => language(es, en, sp);
    const scope = section.querySelector('[data-area-type]');
    const input = section.querySelector('[data-area-search]');
    const status = section.querySelector('[data-area-status]');
    const results = section.querySelector('[data-area-results]');
    const more = section.querySelector('[data-area-more]');
    const view = views.get(code) || { query: '', type: 'all', limit: pageSize };
    views.set(code, view);
    input.value = view.query;
    scope.value = view.type;
    section.querySelector('.area-interactive').hidden = false;
    status.textContent = t('Loading locations…', 'Cargando ubicaciones…');
    const inquiry = label => './contact.html?location=' + encodeURIComponent(label + ', ' + code) + '#estimate-form';
    function row(item) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      const tag = document.createElement('small');
      tag.textContent = item.kind === 'county' ? t('County or equivalent', 'Condado o equivalente') : t('City or community', 'Ciudad o localidad');
      tag.textContent += ' · ' + (item.slug ? t('Area details', 'Ver detalles') : t('Check availability', 'Consultar disponibilidad'));
      link.href = item.slug ? './' + item.slug + '.html' : inquiry(item.label);
      const title = document.createElement('strong');
      title.textContent = es ? item.spanish : item.label;
      link.append(title, tag);
      li.append(link);
      return li;
    }
    function askDirectly() {
      const link = document.createElement('a');
      link.href = inquiry(input.value.trim() || (es ? states[code].es : states[code].en));
      link.textContent = t('Ask EBC about this location', 'Consulta esta ubicación con EBC');
      status.append(' ', link);
    }
    input.oninput = () => { view.query = input.value; view.limit = pageSize; };
    scope.onchange = () => { view.type = scope.value; view.limit = pageSize; };
    readState(code).then(items => {
      if (!section.isConnected) return;
      function display() {
        const query = normalize(view.query.trim());
        const matches = items.filter(item => (view.type === 'all' || item.kind === view.type) && (item.search.includes(query) || item.alternate.includes(query)));
        const rank = item => query ? Number(item.short === query) * 4 + Number(item.search.startsWith(query)) * 2 + Number(Boolean(item.slug)) : Number(Boolean(item.slug));
        matches.sort((a, b) => rank(b) - rank(a) || a.label.localeCompare(b.label) || a.name.localeCompare(b.name));
        const count = Math.min(matches.length, view.limit);
        results.replaceChildren(...matches.slice(0, count).map(row));
        more.hidden = count >= matches.length;
        status.textContent = matches.length
          ? t('Showing ' + count + ' of ' + matches.length + ' locations.', 'Se muestran ' + count + ' de ' + matches.length + ' ubicaciones.')
          : t('No matching locations.', 'No hay coincidencias.');
        if (!matches.length) askDirectly();
      }
      function filter() { view.query = input.value; view.type = scope.value; view.limit = pageSize; display(); }
      input.oninput = filter;
      scope.onchange = filter;
      more.onclick = () => { view.limit += pageSize; display(); };
      display();
    }).catch(() => {
      if (!section.isConnected) return;
      status.textContent = t('The location list could not load.', 'No se pudo cargar la lista de ubicaciones.');
      askDirectly();
      input.oninput = () => { status.replaceChildren(); askDirectly(); };
    });
  }

  function mount(root, es) {
    const index = root.querySelector('[data-state-index]');
    if (index) mountIndex(index);
    const section = root.querySelector('[data-area-state]');
    if (section) mountFinder(section, es);
  }
  window.EBCAreaDirectory = { hub, stateFinder, mount };
})();
