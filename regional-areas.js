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
    ["AL", "Alabama", "Alabama", 67, 595],
    ["AK", "Alaska", "Alaska", 30, 355],
    ["AZ", "Arizona", "Arizona", 15, 467],
    ["AR", "Arkansas", "Arkansas", 75, 626],
    ["CA", "California", "California", 58, 1622],
    ["CO", "Colorado", "Colorado", 64, 485],
    ["CT", "Connecticut", "Connecticut", 9, 215],
    ["DE", "Delaware", "Delaware", 3, 79],
    ["FL", "Florida", "Florida", 67, 958],
    ["GA", "Georgia", "Georgia", 159, 676],
    ["HI", "Hawaii", "Hawái", 5, 163],
    ["ID", "Idaho", "Idaho", 44, 235],
    ["IL", "Illinois", "Illinois", 102, 1461],
    ["IN", "Indiana", "Indiana", 92, 974],
    ["IA", "Iowa", "Iowa", 99, 1026],
    ["KS", "Kansas", "Kansas", 105, 740],
    ["KY", "Kentucky", "Kentucky", 120, 553],
    ["LA", "Louisiana", "Luisiana", 64, 484],
    ["ME", "Maine", "Maine", 16, 155],
    ["MD", "Maryland", "Maryland", 24, 536],
    ["MA", "Massachusetts", "Massachusetts", 14, 248],
    ["MI", "Michigan", "Michigan", 83, 745],
    ["MN", "Minnesota", "Minnesota", 87, 916],
    ["MS", "Mississippi", "Misisipi", 82, 427],
    ["MO", "Missouri", "Misuri", 115, 1081],
    ["MT", "Montana", "Montana", 56, 497],
    ["NE", "Nebraska", "Nebraska", 93, 593],
    ["NV", "Nevada", "Nevada", 17, 138],
    ["NH", "New Hampshire", "Nuevo Hampshire", 10, 100],
    ["NJ", "New Jersey", "Nueva Jersey", 21, 701],
    ["NM", "New Mexico", "Nuevo México", 33, 528],
    ["NY", "New York", "Nueva York", 62, 1293],
    ["NC", "North Carolina", "Carolina del Norte", 100, 785],
    ["ND", "North Dakota", "Dakota del Norte", 53, 406],
    ["OH", "Ohio", "Ohio", 88, 1265],
    ["OK", "Oklahoma", "Oklahoma", 77, 846],
    ["OR", "Oregon", "Oregón", 36, 426],
    ["PA", "Pennsylvania", "Pensilvania", 67, 2002],
    ["RI", "Rhode Island", "Rhode Island", 5, 36],
    ["SC", "South Carolina", "Carolina del Sur", 46, 475],
    ["SD", "South Dakota", "Dakota del Sur", 66, 485],
    ["TN", "Tennessee", "Tennessee", 95, 504],
    ["TX", "Texas", "Texas", 254, 1864],
    ["UT", "Utah", "Utah", 29, 334],
    ["VT", "Vermont", "Vermont", 14, 180],
    ["VA", "Virginia", "Virginia", 133, 700],
    ["WA", "Washington", "Washington", 39, 639],
    ["WV", "West Virginia", "Virginia Occidental", 55, 439],
    ["WI", "Wisconsin", "Wisconsin", 72, 807],
    ["WY", "Wyoming", "Wyoming", 23, 205]
  ];
  const stateIndex = {};
  for (const [code, en, es, counties, places] of stateList) {
    const key = slug(en);
    stateIndex[code] = { code, slug: key, en, es, counties, places };
    if (pages[key]) continue;
    pages[key] = {
      slug: key, state: code, kind: 'state', directoryOnly: true, availabilityByRequest: true,
      title: [en, es],
      intro: [
        'Find your project location in ' + en + ' and ask EBC about availability. Our crew is based in Greer, South Carolina. Edgar will confirm travel before arranging a visit.',
        'Busca la ubicación de tu obra en ' + es + ' y consulta la disponibilidad de EBC. La cuadrilla tiene su base en Greer, Carolina del Sur. Edgar confirma el traslado antes de agendar una visita.'
      ],
      cover: pages['service-areas'].cover, related: []
    };
    groups.state.push(key);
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
