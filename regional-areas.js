/* County memberships are from Census SUB-EST2025, summary level 157. */
(() => {
  'use strict';
  const { pages, groups } = window.EBCPageCatalog;
  const statePages = { SC: 'south-carolina', NC: 'north-carolina', GA: 'georgia' };
  const cityCounties = {
    SC: {
      "Travelers Rest": ["Greenville"],
      "Fountain Inn": ["Greenville", "Laurens"],
      "Mauldin": ["Greenville"],
      "Duncan": ["Spartanburg"],
      "Lyman": ["Spartanburg"],
      "Inman": ["Spartanburg"],
      "Clemson": ["Anderson", "Pickens"],
      "Seneca": ["Oconee"],
      "Gaffney": ["Cherokee"],
      "Newberry": ["Newberry"],
      "York": ["York"],
      "Chester": ["Chester"],
      "McCormick": ["McCormick"],
      "Woodruff": ["Spartanburg"]
    },
    NC: {
      "Hendersonville": ["Henderson"],
      "Asheville": ["Buncombe"],
      "Brevard": ["Transylvania"],
      "Columbus": ["Polk"],
      "Tryon": ["Polk"],
      "Shelby": ["Cleveland"],
      "Forest City": ["Rutherford"],
      "Franklin": ["Macon"],
      "Waynesville": ["Haywood"],
      "Morganton": ["Burke"],
      "Rutherfordton": ["Rutherford"],
      "Saluda": ["Henderson", "Polk"],
      "Marion": ["McDowell"],
      "Fletcher": ["Henderson"]
    },
    GA: {
      "Hartwell": ["Hart"],
      "Toccoa": ["Stephens"],
      "Clayton": ["Rabun"],
      "Clarkesville": ["Habersham"],
      "Cornelia": ["Habersham"],
      "Lavonia": ["Franklin", "Hart"],
      "Commerce": ["Jackson"],
      "Jefferson": ["Jackson"],
      "Cleveland": ["White"],
      "Dahlonega": ["Lumpkin"],
      "Elberton": ["Elbert"],
      "Baldwin": ["Banks", "Habersham"],
      "Carnesville": ["Franklin"],
      "Dillard": ["Rabun"]
    }
  };
  const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');
  const countySlug = (name, state) => slug(name) + '-county-' + state.toLowerCase();
  const citySlug = (name, state) => slug(name) + '-' + state.toLowerCase();

  const stateList = [
    ["GA", "Georgia", "Georgia", 159, 676],
    ["NC", "North Carolina", "Carolina del Norte", 100, 785],
    ["SC", "South Carolina", "Carolina del Sur", 46, 475]
  ];
  const stateIndex = {};
  for (const [code, en, es, counties, places] of stateList) {
    const key = slug(en);
    stateIndex[code] = { code, slug: key, en, es, counties, places };
  }
  window.EBCAreaStates = stateIndex;

  const originalCounties = new Set(groups.county);

  for (const [state, cities] of Object.entries(cityCounties)) {
    const parent = pages[statePages[state]];
    const counties = new Set(Object.values(cities).flat());
    for (const name of counties) {
      const key = countySlug(name, state);
      if (pages[key]) continue;
      const localCities = Object.keys(cities).filter(city => cities[city].includes(name));
      const names = localCities.join(', ');
      pages[key] = {
        slug: key, state, kind: 'county', county: name, availabilityByRequest: true,
        title: [name + ' County, ' + state, 'Condado de ' + name + ', ' + state],
        intro: [
          'Have a project in ' + name + ' County? Start with the address and a photo of the site. Edgar will confirm whether the crew can travel there before scheduling a visit.',
          '¿Tienes una obra en el condado de ' + name + '? Comparte la dirección y una foto del terreno. Edgar confirmará si la cuadrilla puede trasladarse antes de agendar una visita.'
        ],
        sections: [{
          title: ['Project location', 'Ubicación de la obra'],
          text: [
            'The directory includes ' + names + '. If the property is outside city limits, use the street address or ZIP code when you contact EBC.',
            'El directorio incluye ' + names + '. Si el terreno queda fuera de los límites de la ciudad, indica la dirección o el código postal al contactar a EBC.'
          ]
        }],
        cover: parent.cover, related: [parent.slug, 'services', 'films']
      };
      groups.county.push(key);
      parent.related.push(key);
    }
    for (const [city, names] of Object.entries(cities)) {
      const key = citySlug(city, state);
      const relatedCounties = names.map(name => countySlug(name, state));
      const list = names.join(' and ') + (names.length === 1 ? ' County' : ' counties');
      const countiesEs = (names.length === 1 ? 'el condado de ' : 'los condados de ') + names.join(' y ');
      const availableByRequest = !relatedCounties.some(county => originalCounties.has(county));
      const en = availableByRequest ? 'Send the site address to check crew availability from Greer.' : 'Send the site address and a photo so Edgar can review access and plan the estimate.';
      const es = availableByRequest ? 'Envía la dirección de la obra para consultar si la cuadrilla puede trasladarse desde Greer.' : 'Envía la dirección y una foto para que Edgar revise el acceso y prepare el estimado.';
      pages[key] = {
        slug: key, state, kind: 'city', availabilityByRequest: availableByRequest,
        title: [city + ', ' + state, city + ', ' + state],
        intro: [city + ' is in ' + list + '. ' + en, city + ' se encuentra en ' + countiesEs + '. ' + es],
        cover: parent.cover, related: [...relatedCounties, parent.slug, 'services', 'films']
      };
      groups.city.push(key);
      parent.related.push(key);
      for (const county of relatedCounties) pages[county].related.push(key);
    }
  }
})();
