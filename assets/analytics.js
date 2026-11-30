(() => {
  const controls = document.querySelector('[data-analytics-controls]');
  if (!controls || location.origin !== controls.dataset.analyticsOrigin) return;

  const { analyticsId } = controls.dataset;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!/^G-[A-Z0-9]+$/.test(analyticsId) || !canonical) return;

  const preferenceKey = 'academic-site-analytics';
  const allowButton = controls.querySelector('[data-analytics-choice="allowed"]');
  const declineButton = controls.querySelector('[data-analytics-choice="declined"]');
  const status = controls.querySelector('[data-analytics-status]');
  const disableKey = 'ga-disable-' + analyticsId;
  let tagLoaded = false;

  function readPreference() {
    try {
      return localStorage.getItem(preferenceKey);
    } catch {
      return null;
    }
  }

  function writePreference(value) {
    try {
      localStorage.setItem(preferenceKey, value);
    } catch {
      // The current page still honors the choice when storage is unavailable.
    }
  }

  function startAnalytics() {
    if (tagLoaded || location.search || location.hash) return;
    tagLoaded = true;
    window[disableKey] = false;
    const pageLocation = canonical.href;
    const deniedAds = {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    };

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }

    gtag('consent', 'default', { ...deniedAds, analytics_storage: 'denied' });
    gtag('consent', 'update', { ...deniedAds, analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', analyticsId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'none',
      send_page_view: false,
      page_location: pageLocation,
      page_referrer: '',
    });
    gtag('event', 'page_view', {
      send_to: analyticsId,
      page_location: pageLocation,
      page_referrer: '',
    });

    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(analyticsId);
    document.head.append(script);
  }

  function applyPreference(choice) {
    const allowed = choice === 'allowed';
    allowButton.disabled = allowed;
    declineButton.textContent = allowed ? 'Turn analytics off' : 'Keep analytics off';
    status.textContent = allowed ? 'Analytics allowed.' : 'Analytics off.';
    window[disableKey] = !allowed;

    if (allowed) {
      startAnalytics();
    } else if (tagLoaded) {
      for (const name of ['_ga', '_ga_' + analyticsId.slice(2)]) {
        document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax';
      }
      location.reload();
    }
  }

  for (const button of [allowButton, declineButton]) {
    button.addEventListener('click', () => {
      const choice = button.dataset.analyticsChoice;
      writePreference(choice);
      applyPreference(choice);
    });
  }
  window.addEventListener('storage', (event) => {
    if (event.key === preferenceKey) applyPreference(event.newValue);
  });

  controls.hidden = false;
  applyPreference(readPreference());
})();
