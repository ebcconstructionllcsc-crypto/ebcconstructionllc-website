import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';

const origin = 'https://ebcconstructionllc.com';
const source = path.resolve(import.meta.dirname, '..');
const styles = ['brand.css','content-pages.css','cinema.css','film-dividers.css'];
const shared = ['site-pages-data.js','regional-areas.js','film-library.js','layout.js','brand.js','cinema.js','area-directory.js','content-pages.js'];
const client = [...shared,'navigation.js','analytics.js'];
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function renderShowcase(output) {
  const ctx = vm.createContext({console, URL, URLSearchParams, Map, Set});
  ctx.window = ctx;
  for (const file of shared) vm.runInContext(fs.readFileSync(path.join(source,file),'utf8'), ctx, {filename:file});
  const greerScript = 'greer-page.js';
  const greerSource = fs.readFileSync(path.join(source, greerScript));
  vm.runInContext(greerSource.toString(), ctx, {filename: greerScript});
  fs.writeFileSync(path.join(output, greerScript), greerSource);
  const greerVersion = createHash('sha256').update(greerSource).digest('hex').slice(0, 12);
  const catalog = ctx.EBCPageCatalog.pages;
  const versioned = {};
  for (const file of [...styles,...client]) {
    const bytes = fs.readFileSync(path.join(source,file));
    fs.writeFileSync(path.join(output,file),bytes);
    versioned[file] = './'+file+'?v='+createHash('sha256').update(bytes).digest('hex').slice(0,12);
  }
  for (const directory of ['media','photos']) fs.cpSync(path.join(source,directory),path.join(output,directory),{recursive:true});
  // The detailed intake keeps its existing photo selection, address lookup, review and recovery flows.
  const detailed = fs.readFileSync(path.join(output,'contact.html'),'utf8')
    .replace('</head>','<meta name="robots" content="noindex,follow"></head>')
    .replace('<a href="news.html" data-en="Updates"', '<a href="films.html" data-en="Videos" data-es="Videos">Videos</a><a href="service-areas.html" data-en="Service areas" data-es="Cobertura">Service areas</a><a href="news.html" data-en="Updates"')
    .replace(/<a[^>]+href="https:\/\/www\.instagram\.com\/[^"]+"[^>]*>[\s\S]*?<\/a>/gi,'')
    .replace(/[ \t]+$/gm, '');
  fs.writeFileSync(path.join(output,'estimate-request.html'),detailed);
  const oldHome=fs.readFileSync(path.join(output,'index.html'),'utf8');
  const organization=oldHome.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/)?.[0]||'';
  const verification=oldHome.match(/<meta name="google-site-verification"[^>]+>/)?.[0]||'';
  const stylesheet=styles.map(file=>'<link rel="stylesheet" href="'+versioned[file]+'">').join('');
  function pageHtml(slug, page) {
    const home=slug==='index', canonical=home?origin+'/':origin+'/'+slug+'.html';
    const heading=home?'California Style Concrete':(page.heading || page.title)[0].replace(/[.\s]+$/,'');
    const intro=home?'California Style driveways, patios and outdoor spaces in Upstate South Carolina. Explore the project gallery or request an estimate from Edgar.':page.intro[0];
    const title=escape(heading)+' | EBC Construction LLC';
    const poster=home||slug==='california-style'?ctx.EBCFilmLibrary.background.poster:page.cover;
    const socialImage=escape(new URL(poster || './photos/hero-patio.webp',origin).href);
    const nav=ctx.EBCLayout.links(false,slug);
    const includeDirectory = slug === 'service-areas' || page.kind === 'state';
    const pageScripts = slug === 'greer-sc' ? [...client] : client;
    if (slug === 'greer-sc') {
      pageScripts.splice(pageScripts.indexOf('navigation.js'), 0, greerScript);
      versioned[greerScript] = './' + greerScript + '?v=' + greerVersion;
    }
    const javascript = pageScripts.filter(file => file !== 'area-directory.js' || includeDirectory)
      .map(file => '<script defer src="' + versioned[file] + '"></script>').join('');
    const locationData = page.kind === 'state'
      ? JSON.parse(fs.readFileSync(path.join(source, 'assets', 'locations', page.state.toLowerCase() + '.json'), 'utf8'))
      : null;
    const body=home?ctx.EBCLayout.home(false):ctx.EBCPages.render(slug,false,locationData);
    return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${title}</title><meta name="description" content="${escape(intro)}"><link rel="canonical" href="${canonical}">
<meta name="ebc-release" content="project-films-dec11"><meta name="theme-color" content="#151515">
<meta property="og:type" content="website"><meta property="og:title" content="${title}"><meta property="og:description" content="${escape(intro)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${socialImage}">
${home?verification+organization:''}<link rel="icon" href="./photos/logo.png"><link rel="preload" href="./assets/fonts/raleway-latin.woff2" as="font" type="font/woff2" crossorigin>
${home||slug==='california-style'?'<link rel="preload" href="'+escape(poster)+'" as="image" fetchpriority="high">':''}
${stylesheet}${home?'<link rel="stylesheet" href="./assets/reference-motion.css?v=portfolio-1">':''}${javascript}<noscript><style>.ec-estimate-form,.quick-contact,.cinema-back-controls{display:none}.ebs-reveal{opacity:1;transform:none}.basic-links{display:flex;flex-wrap:wrap;gap:1rem;padding:1rem}.site-top{position:static;background:#171717}</style></noscript></head>
<body><a class="shell-skip" href="#main">Skip to content</a><header class="site-top"><div class="site-nav"><a href="./index.html" aria-label="EBC Construction" class="ebc-lockup"><span class="ebc-mark"></span><span class="ebc-wordmark">EBC<small>Construction LLC</small></span></a><nav class="nav-wide" aria-label="Main navigation">${nav}</nav></div><noscript><nav class="basic-links">${nav}</nav></noscript></header>
<main id="main" tabindex="-1">${body}</main><div class="footer-host"><footer class="basic-links"><a href="tel:+18644502954">Edgar · (864) 450-2954</a> · <a href="sms:+18644502954">Text Edgar</a> · <a href="./contact.html">Free estimate</a></footer></div><aside class="quick-contact"></aside></body></html>`;
  }
  for (const [slug, page] of Object.entries(catalog)) {
    if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('Invalid page name '+slug);
    fs.writeFileSync(path.join(output,slug+'.html'),pageHtml(slug,page) + (slug === 'index' ? '\n' : ''));
  }
  // Keep older shared homepage links, including their query strings and fragments.
  for (const alias of ['signature','legacy']) {
    fs.writeFileSync(path.join(output,alias+'.html'),'<!doctype html><html lang="en"><head><meta charset="utf-8"><title>EBC Construction LLC</title><link rel="canonical" href="'+origin+'/"><script>location.replace("./index.html"+location.search+location.hash)</script><meta http-equiv="refresh" content="0;url=./index.html"></head><body><a href="./index.html">EBC Construction LLC</a></body></html>');
  }
  const urls=Object.keys(catalog).map(slug=>'<url><loc>'+origin+'/'+(slug==='index'?'':slug+'.html')+'</loc></url>').join('\n');
  fs.writeFileSync(path.join(output,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls+'\n</urlset>\n');
}
