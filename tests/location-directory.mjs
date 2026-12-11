import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

export async function verifyLocationDirectory(out, origin) {
  const read = file => fs.readFileSync(path.join(out, file), 'utf8');
  const open = file => new JSDOM(read(file), { url: origin + '/' + file, runScripts: 'outside-only' });
  const load = (window, files) => files.forEach(file => window.eval(read(file)));
  const directoryScripts = ['site-pages-data.js', 'regional-areas.js', 'area-directory.js'];
  const hub = open('service-areas.html');
  try {
    const w = hub.window;
    load(w, directoryScripts);
    const states = Object.values(w.EBCAreaStates);
    assert.equal(states.length, 50);
    assert.equal(w.document.querySelectorAll('[data-state-code]').length, states.length);
    assert.equal(w.document.querySelectorAll('.area-other-states [data-state-code]').length, 47);
    assert.ok(read('texas.html').includes('<meta name="robots" content="noindex,follow">'));
    assert.ok(!read('sitemap.xml').includes('/texas.html'));
    assert.ok(read('sitemap.xml').includes('/south-carolina.html'));
    let counties = 0;
    let places = 0;
    for (const state of states) {
      const file = 'assets/locations/' + state.code.toLowerCase() + '.json';
      const data = JSON.parse(read(file));
      assert.equal(data.counties.length, state.counties);
      assert.equal(data.places.length, state.places);
      assert.equal(new Set(data.places).size, data.places.length);
      assert.equal(new Set(data.counties).size, data.counties.length);
      assert.ok(read(state.slug + '.html').includes('data-area-state="' + state.code + '"'));
      counties += state.counties;
      places += state.places;
    }
    assert.deepEqual([counties, places], [3143, 32070]);
    w.EBCAreaDirectory.mount(w.document, false);
    const search = w.document.querySelector('[data-state-search]');
    if (search) {
      search.value = 'TX';
      search.dispatchEvent(new w.Event('input'));
      const visible = w.document.querySelectorAll('.area-other-states [data-state-code]:not([hidden])');
      assert.equal(visible.length, 1);
      assert.equal(visible[0].dataset.stateCode, 'TX');
    }
    assert.equal(w.document.querySelector('[data-state-code="SC"] a').getAttribute('href'), './south-carolina.html#area-finder');
    assert.ok(w.EBCPageCatalog.pages['fountain-inn-sc'].related.includes('laurens-county-sc'));
    assert.ok(w.EBCPageCatalog.pages['greenville-county-sc'].related.includes('fountain-inn-sc'));
    assert.ok(w.EBCPageCatalog.pages['fountain-inn-sc'].related.includes('greenville-county-sc'));
    assert.ok(w.EBCPageCatalog.pages['laurens-county-sc'].related.includes('fountain-inn-sc'));
  } finally { hub.window.close(); }

  const state = open('south-carolina.html');
  try {
    const w = state.window, doc = w.document;
    load(w, directoryScripts);
    let requests = 0;
    w.fetch = async url => {
      requests++;
      assert.equal(url, './assets/locations/sc.json?v=2026');
      return { ok: true, json: async () => JSON.parse(read('assets/locations/sc.json')) };
    };
    w.EBCAreaDirectory.mount(doc, true);
    const field = doc.querySelector('[data-area-search]');
    const kind = doc.querySelector('[data-area-type]');
    field.value = 'condado de newberry';
    field.dispatchEvent(new w.Event('input'));
    await new Promise(resolve => setImmediate(resolve));
    const first = () => doc.querySelector('[data-area-results] a');
    assert.equal(first().getAttribute('href'), './newberry-county-sc.html');
    kind.value = 'place';
    kind.dispatchEvent(new w.Event('change'));
    assert.equal(first(), null);
    field.value = 'Charleston';
    field.dispatchEvent(new w.Event('input'));
    const contact = new URL(first().href);
    assert.equal(contact.pathname, '/contact.html');
    assert.equal(contact.searchParams.get('location'), 'Charleston, SC');
    field.value = 'Fountain Inn';
    field.dispatchEvent(new w.Event('input'));
    assert.equal(first().getAttribute('href'), './fountain-inn-sc.html');
    field.value = '';
    field.dispatchEvent(new w.Event('input'));
    assert.equal(doc.querySelectorAll('[data-area-results] li').length, 16);
    doc.querySelector('[data-area-more]').click();
    assert.equal(doc.querySelectorAll('[data-area-results] li').length, 32);
    assert.equal(requests, 1);
    const formPage = new JSDOM(read('contact.html'), { url: contact.href, runScripts: 'outside-only' });
    try {
      const cw = formPage.window;
      load(cw, ['site-pages-data.js','regional-areas.js','film-library.js','layout.js','brand.js','cinema.js','content-pages.js']);
      cw.EBCContact.mount(cw.document.querySelector('main'), false);
      assert.equal(cw.document.querySelector('[name="location"]').value, 'Charleston, SC');
    } finally { formPage.window.close(); }
  } finally { state.window.close(); }
}
