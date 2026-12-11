(() => {
  if (!['ebcconstructionllc.com','www.ebcconstructionllc.com'].includes(location.hostname)) return;
  const file = location.pathname.split('/').pop().replace(/\.html$/, '') || 'index';
  if (!Object.hasOwn(window.EBCPageCatalog.pages, file)) return;
  const measurementId = 'G-6ETD936XE7';
  const pageLocation = location.origin + location.pathname;
  let referrer = '';
  try { referrer = new URL(document.referrer).origin; } catch {}
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId, {
    page_location: pageLocation, page_referrer: referrer,
    allow_google_signals: false, allow_ad_personalization_signals: false
  });
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  document.head.append(tag);
  const record = name => window.gtag('event', name, {page_location:pageLocation, page_referrer:referrer});
  let started = false;
  document.addEventListener('input', event => {
    if (!started && event.target.closest('.ec-estimate-form')) { started = true; record('estimate_start'); }
  });
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (!link) return;
    if (link.protocol==='tel:') return record('click_to_call');
    if (link.protocol==='sms:') return record('click_to_text');
    if (link.protocol==='mailto:') return record('click_to_email');
    if (link.origin!==location.origin) return;
    const slug=link.pathname.split('/').pop().replace(/\.html$/,'');
    const kind=window.EBCPageCatalog.pages[slug]?.kind;
    if (slug==='contact' || link.hash==='#contact' || slug==='estimate-request') record('click_estimate');
    else if (kind==='service') record('view_service_click');
    else if (['project','album','story'].includes(kind)) record('view_project_click');
  });
})();
