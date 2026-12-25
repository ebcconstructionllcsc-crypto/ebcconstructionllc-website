(() => {
  const form = document.querySelector('#estimate-form');
  const review = form?.querySelector('#estimate-review');
  const actions = review?.querySelector('.estimate-review-actions');
  const transferNote = review?.querySelector('.transfer-note');
  const editButton = form?.querySelector('#estimate-review-edit');
  const photosInput = form?.querySelector('#photos');
  const intakeNotice = form?.querySelector('#intake-mode-note');
  const reviewKicker = review?.querySelector('.estimate-review-heading .kicker');
  const reviewTitle = review?.querySelector('#estimate-review-title');
  const reviewIntro = review?.querySelector('.estimate-review-heading p');

  if (!form || !review || !actions || !transferNote || !editButton || !photosInput) return;

  // Until server email delivery is configured and verified, use the existing
  // on-device review/share flow. Never save a request only to the unused CRM.
  if (form.dataset.deliveryMode === 'email') {
    const emailLink = actions.querySelector('#email-request');
    if (emailLink) actions.prepend(emailLink);
    return;
  }

  const ENDPOINT = 'https://tcjtodjxxszhhmsvqtge.supabase.co/functions/v1/submit-website-lead';
  const REQUEST_TIMEOUT_MS = 90000;
  // Holiday offer ends at midnight Eastern after January 15.
  const offerOpen = () => Date.now() < Date.parse('2027-01-16T00:00:00-05:00');
  const projectField = form.querySelector('#project');
  const promoBox = document.createElement('div');
  promoBox.className = 'estimate-field';
  promoBox.style.cssText = 'grid-column:1/-1;padding:16px;border:1px solid #b89452;border-radius:14px';
  promoBox.innerHTML = '<label for="ebc-promo"></label><input id="ebc-promo" type="text" autocomplete="off" maxlength="30" placeholder="EBC500" aria-describedby="promo-status"><small id="promo-status" role="status"></small>';
  const promoInput = promoBox.querySelector('input');
  const promoReview = document.createElement('p');
  const promoValid = () => offerOpen() && promoInput.value.trim().toUpperCase() === 'EBC500';
  function showPromo() {
    const es = document.documentElement.lang === 'es';
    const active = offerOpen();
    promoBox.hidden = !active;
    promoBox.querySelector('label').textContent = es ? 'Código de descuento (opcional)' : 'Promo code (optional)';
    const confirmed = es ? 'EBC500 · Solicitud de 500 USD de descuento incluida. EBC aplicará el descuento al preparar tu estimado.' : 'EBC500 · 500 USD off requested. EBC will apply the discount when preparing your estimate.';
    const hint = es ? 'Escribe EBC500 para ahorrar 500 USD en cualquier servicio hasta el 15 de enero de 2027.' : 'Enter EBC500 for 500 USD off any service through January 15, 2027.';
    const invalid = es ? 'Código incorrecto. Usa EBC500 o deja el campo vacío.' : 'Invalid code. Use EBC500 or leave this field blank.';
    promoBox.querySelector('small').textContent = promoValid() ? confirmed : promoInput.value.trim() ? invalid : hint;
    promoInput.setCustomValidity(active && promoInput.value.trim() && !promoValid() ? invalid : '');
    promoReview.hidden = !promoValid();
    promoReview.textContent = promoValid() ? confirmed : '';
    projectField.maxLength = promoValid() ? 4960 : 5000;
    projectField.setCustomValidity(promoValid() && projectField.value.length > 4960 ? (es ? 'Reduce la descripción a 4960 caracteres.' : 'Shorten the description to 4960 characters.') : '');
  }
  if (projectField && offerOpen()) {
    projectField.closest('.estimate-field')?.before(promoBox);
    actions.before(promoReview);
    promoInput.addEventListener('input', showPromo);
    projectField.addEventListener('input', showPromo);
    window.addEventListener('ebc:languagechange', showPromo);
    form.addEventListener('reset', () => setTimeout(showPromo, 0));
    if (new URLSearchParams(location.search).get('promo')?.toUpperCase() === 'EBC500') promoInput.value = 'EBC500';
    showPromo();
    const expiry = setInterval(() => {
      if (!offerOpen()) { clearInterval(expiry); if (!submitted) showPromo(); }
    }, 30000);
  }

  const requestControls = [...form.querySelectorAll('input, select, textarea, #use-location, button[type="submit"]')];

  let sending = false;
  let submitted = false;
  let reference = '';
  let emailNotified = false;

  const isSpanish = () => document.documentElement.lang === 'es';
  const copy = (english, spanish) => isSpanish() ? spanish : english;

  form.dataset.submissionMode = 'direct';

  document.querySelector('.estimate-transfer-instruction')?.remove();
  document.querySelector('#estimate-transfer-status')?.remove();

  const instruction = document.createElement('p');
  instruction.className = 'estimate-direct-instruction';
  instruction.dataset.en = 'Confirm the information below, then send your request and selected photos directly to EBC.';
  instruction.dataset.es = 'Confirma la información y envía tu solicitud y las fotos seleccionadas directamente a EBC.';

  const status = document.createElement('p');
  status.id = 'direct-estimate-status';
  status.className = 'estimate-transfer-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  status.setAttribute('aria-atomic', 'true');

  const sendButton = document.createElement('button');
  sendButton.id = 'direct-estimate-submit';
  sendButton.className = 'btn primary';
  sendButton.type = 'button';
  sendButton.dataset.en = 'Send request to EBC';
  sendButton.dataset.es = 'Enviar solicitud a EBC';

  // Keep the existing prepared SMS link: its request details are updated by app.js.
  const textLink = actions.querySelector('#text-request');
  const emailLink = actions.querySelector('#email-request');
  const callLinks = [...actions.querySelectorAll('a[href^="tel:"]')];
  const fallback = document.createElement('div');
  fallback.id = 'estimate-contact-fallback';
  fallback.className = 'estimate-contact-fallback';
  fallback.hidden = true;
  const fallbackText = document.createElement('p');
  fallbackText.dataset.en = 'You can call or open a text with your request details. For a text, attach your photos in the messaging app and press Send there.';
  fallbackText.dataset.es = 'Puedes llamar o abrir un mensaje con los detalles de tu solicitud. Para enviarlo por mensaje, adjunta tus fotos en la aplicación de mensajes y presiona Enviar allí.';
  const fallbackActions = document.createElement('div');
  fallbackActions.className = 'estimate-review-actions';
  if (emailLink) fallbackActions.append(emailLink);
  callLinks.forEach(link => fallbackActions.append(link));
  if (textLink) fallbackActions.append(textLink);
  fallback.append(fallbackText, fallbackActions);
  actions.replaceChildren(sendButton, editButton);
  actions.before(instruction);
  transferNote.before(status, fallback);

  function localizeStaticText() {
    if (intakeNotice) {
      const strong = intakeNotice.querySelector('strong');
      const paragraph = intakeNotice.querySelector('p');
      if (strong) {
        strong.dataset.en = 'Review first. Send when you’re ready.';
        strong.dataset.es = 'Primero revisa. Envía cuando estés listo.';
        strong.textContent = copy(strong.dataset.en, strong.dataset.es);
      }
      if (paragraph) {
        paragraph.dataset.en = 'You can check your details and photos before pressing Send request to EBC. Keep this page open for your confirmation.';
        paragraph.dataset.es = 'Puedes revisar tus datos y fotos antes de presionar Enviar solicitud a EBC. Mantén esta página abierta para ver la confirmación.';
        paragraph.textContent = copy(paragraph.dataset.en, paragraph.dataset.es);
      }
    }

    if (reviewKicker) {
      reviewKicker.dataset.en = submitted ? 'Request submitted' : 'Ready to send';
      reviewKicker.dataset.es = submitted ? 'Solicitud enviada' : 'Listo para enviar';
      reviewKicker.textContent = copy(reviewKicker.dataset.en, reviewKicker.dataset.es);
    }
    if (reviewTitle) {
      reviewTitle.dataset.en = submitted ? (emailNotified ? 'Request received by EBC.' : 'One more step: contact Edgar.') : 'Review your request before sending.';
      reviewTitle.dataset.es = submitted ? (emailNotified ? 'Solicitud recibida por EBC.' : 'Un paso más: contacta a Edgar.') : 'Revisa tu solicitud antes de enviarla.';
      reviewTitle.textContent = copy(reviewTitle.dataset.en, reviewTitle.dataset.es);
    }
    if (reviewIntro) {
      reviewIntro.dataset.en = submitted
        ? (emailNotified ? 'Your request has been accepted for email delivery to EBC.' : 'Your details were saved, but the email notification was not confirmed.')
        : 'Confirm the details and photos. Nothing is sent until you press the gold button.';
      reviewIntro.dataset.es = submitted
        ? (emailNotified ? 'Tu solicitud fue aceptada para envío por correo a EBC.' : 'Tus datos se guardaron, pero no se confirmó la notificación por correo.')
        : 'Confirma los detalles y las fotos. Nada se envía hasta que presiones el botón dorado.';
      reviewIntro.textContent = copy(reviewIntro.dataset.en, reviewIntro.dataset.es);
    }

    instruction.textContent = copy(instruction.dataset.en, instruction.dataset.es);
    fallbackText.textContent = copy(fallbackText.dataset.en, fallbackText.dataset.es);
    sendButton.textContent = sending
      ? copy('Sending securely…', 'Enviando de forma segura…')
      : copy(sendButton.dataset.en, sendButton.dataset.es);

    transferNote.dataset.en = 'After a successful delivery, this page will show an EBC confirmation reference. You do not need to open Messages or Mail.';
    transferNote.dataset.es = 'Después de enviarse correctamente, esta página mostrará una referencia de confirmación de EBC. No necesitas abrir Mensajes ni Correo.';
    transferNote.textContent = copy(transferNote.dataset.en, transferNote.dataset.es);

    if (submitted) {
      const formStatus = form.querySelector('.form-status');
      if (formStatus) {
        formStatus.dataset.en = 'Request submitted. See the delivery status below.';
        formStatus.dataset.es = 'Solicitud enviada. Consulta el estado de entrega abajo.';
        formStatus.textContent = copy(formStatus.dataset.en, formStatus.dataset.es);
      }
      const reviewButton = form.querySelector('button[type="submit"]');
      if (reviewButton) reviewButton.hidden = true;
      setSuccessStatus();
    } else if (status.dataset.state === 'error' || sending) {
      status.textContent = copy(status.dataset.en, status.dataset.es);
    } else if (!sending) {
      setStatus(
        'Ready. Press the gold button to send this request directly to EBC.',
        'Listo. Presiona el botón dorado para enviar esta solicitud directamente a EBC.',
        'ready'
      );
    }
  }

  function setStatus(english, spanish, state = 'ready') {
    status.dataset.en = english;
    status.dataset.es = spanish;
    status.textContent = copy(english, spanish);
    status.dataset.state = state;
    fallback.hidden = state !== 'error' && state !== 'warning';
  }

  function setSuccessStatus() {
    if (!emailNotified) {
      setStatus(
        `Request saved (${reference}), but email delivery to EBC was not confirmed. Please use Email or Text below to contact Edgar directly.`,
        `Solicitud guardada (${reference}), pero no se confirmó el envío por correo a EBC. Usa Correo o Texto abajo para contactar directamente a Edgar.`,
        'warning'
      );
      return;
    }
    setStatus(
      `Request received by EBC. Confirmation: ${reference}.`,
      `Solicitud recibida por EBC. Confirmación: ${reference}.`,
      'success'
    );
  }

  function errorCopy(code) {
    const errors = {
      email_not_configured: [
        'Online delivery is temporarily unavailable. Use Email or Text below to send your request to Edgar. Your details and photos are still here.',
        'El envío en línea no está disponible por el momento. Usa Correo o Texto abajo para enviar tu solicitud a Edgar. Tus datos y fotos siguen aquí.'
      ],
      too_many_requests: [
        'This phone number submitted several requests recently. Wait a few minutes and try again.',
        'Este número envió varias solicitudes recientemente. Espera unos minutos e inténtalo de nuevo.'
      ],
      too_many_files: [
        'Select no more than 8 photos and try again.',
        'Selecciona un máximo de 8 fotos e inténtalo de nuevo.'
      ],
      invalid_file: [
        'One selected photo is not supported or is larger than 15 MB.',
        'Una foto seleccionada no es compatible o pesa más de 15 MB.'
      ],
      file_upload_failed: [
        'The photos could not be uploaded. Check your connection and try again.',
        'No se pudieron subir las fotos. Revisa tu conexión e inténtalo de nuevo.'
      ],
      missing_or_invalid_fields: [
        'Review the required fields and try again.',
        'Revisa los campos obligatorios e inténtalo de nuevo.'
      ],
      missing_required_fields: [
        'Review the required fields and try again.',
        'Revisa los campos obligatorios e inténtalo de nuevo.'
      ],
      contact_consent_required: [
        'Please confirm that EBC may contact you about this estimate request.',
        'Confirma que EBC puede contactarte sobre esta solicitud de estimado.'
      ],
      submission_failed: [
        'The request could not be saved. Please try again or call EBC.',
        'No se pudo guardar la solicitud. Inténtalo de nuevo o llama a EBC.'
      ],
      invalid_email: [
        'Review the email address and try again.',
        'Revisa el correo electrónico e inténtalo de nuevo.'
      ],
      origin_not_allowed: [
        'This request must be sent from the official EBC website.',
        'Esta solicitud debe enviarse desde el sitio oficial de EBC.'
      ]
    };
    const normalizedCode = String(code || '').toLowerCase();
    return errors[normalizedCode] || [
      'We could not confirm delivery. Call or text EBC before retrying to avoid duplicate requests.',
      'No pudimos confirmar la entrega. Llama o envía un mensaje a EBC antes de reintentar para evitar solicitudes duplicadas.'
    ];
  }

  function submissionBody() {
    const body = new FormData();
    body.append('name', form.querySelector('#name')?.value.trim() || '');
    body.append('phone', form.querySelector('#phone')?.value.trim() || '');
    body.append('email', form.querySelector('#email')?.value.trim() || '');
    body.append('address', form.querySelector('#address')?.value.trim() || '');
    body.append('service', form.querySelector('#service')?.value.trim() || '');
    body.append('preferred_timing', form.querySelector('#timeline')?.value.trim() || '');
    body.append('project', (projectField?.value.trim() || '') + (promoValid() ? '\n[Promo EBC500 - 500 USD OFF]' : ''));
    body.append('locale', document.documentElement.lang || 'en');
    body.append('consent_to_contact', form.querySelector('#consent')?.checked ? 'true' : 'false');
    body.append('company_website', '');
    for (const file of [...photosInput.files]) body.append('photos', file, file.name);
    return body;
  }

  function setBusy(busy) {
    sending = busy;
    requestControls.forEach(control => { control.disabled = busy || submitted; });
    sendButton.disabled = busy || submitted;
    editButton.disabled = busy || submitted;
    review.setAttribute('aria-busy', String(busy));
    sendButton.textContent = busy
      ? copy('Sending securely…', 'Enviando de forma segura…')
      : copy(sendButton.dataset.en, sendButton.dataset.es);
  }

  async function deliverRequest() {
    if (sending || submitted) return;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setBusy(true);
    setStatus(
      'Sending the request and photos securely to EBC…',
      'Enviando la solicitud y las fotos de forma segura a EBC…',
      'sending'
    );

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        body: submissionBody(),
        credentials: 'omit',
        cache: 'no-store',
        signal: controller.signal
      });

      let payload = {};
      try {
        payload = await response.json();
      } catch {
        payload = {};
      }

      if (!response.ok || payload.ok !== true || !payload.reference) {
        const failure = new Error(payload.error || `http_${response.status}`);
        failure.code = String(payload.error || `http_${response.status}`).toLowerCase();
        throw failure;
      }

      emailNotified = payload.emailNotified === true;
      submitted = true;
      reference = String(payload.reference);
      review.dataset.submissionComplete = 'true';
      if (emailNotified) window.dispatchEvent(new Event('ebc:leadreceived'));
      instruction.hidden = true;
      sendButton.disabled = true;
      editButton.hidden = true;
      localizeStaticText();
      setSuccessStatus();
      status.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'center'
      });
    } catch (error) {
      if (error?.name === 'AbortError') {
        setStatus(
          'The connection took too long. We could not confirm delivery. Call or text EBC before retrying to avoid duplicate requests.',
          'La conexión tardó demasiado. No pudimos confirmar la entrega. Llama o envía un mensaje a EBC antes de reintentar para evitar solicitudes duplicadas.',
          'error'
        );
      } else {
        const [english, spanish] = errorCopy(error?.code);
        setStatus(english, spanish, 'error');
      }
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  sendButton.addEventListener('click', deliverRequest);

  const observer = new MutationObserver(() => {
    if (review.hidden && !submitted) {
      setStatus(
        'Review the updated request before sending it.',
        'Revisa la solicitud actualizada antes de enviarla.',
        'ready'
      );
    }
    if (!review.hidden && !submitted) localizeStaticText();
  });
  observer.observe(review, { attributes: true, attributeFilter: ['hidden'] });

  window.addEventListener('ebc:languagechange', localizeStaticText);
  localizeStaticText();
})();
