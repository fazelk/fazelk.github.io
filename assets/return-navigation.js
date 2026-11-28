const mainPane = document.querySelector('#content');
const backLink = document.querySelector('.page-back');
const navigationTiming = performance.getEntriesByType('navigation')[0];

window.addEventListener('pagehide', () => {
  history.replaceState({
    ...history.state,
    academicScroll: { main: mainPane.scrollTop, window: window.scrollY },
  }, '');
});

window.addEventListener('pageshow', (event) => {
  const saved = history.state?.academicScroll;
  if (!saved || (!event.persisted && navigationTiming?.type !== 'back_forward')) return;

  requestAnimationFrame(() => {
    mainPane.scrollTo({ top: saved.main, behavior: 'instant' });
    window.scrollTo({ top: saved.window, behavior: 'instant' });
  });
});

if (backLink && document.referrer) {
  const referringPage = new URL(document.referrer);
  const siteRoot = new URL(backLink.href);
  const isInternal = referringPage.origin === siteRoot.origin &&
    referringPage.pathname.startsWith(siteRoot.pathname) &&
    referringPage.pathname !== location.pathname;

  if (isInternal) {
    const navigationHistory = window.navigation;
    const currentEntry = navigationHistory?.currentEntry;
    const previous = currentEntry && navigationHistory.entries()[currentEntry.index - 1];
    const previousUrl = previous?.url && new URL(previous.url);
    const canGoBack = navigationHistory
      ? previousUrl?.pathname === referringPage.pathname && previousUrl.search === referringPage.search
      : history.length > 1;

    backLink.href = previousUrl && canGoBack ? previousUrl.href : referringPage.href;
    backLink.querySelector('.page-back-label').textContent = 'Back';

    backLink.addEventListener('click', (event) => {
      if (!canGoBack || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || event.defaultPrevented) return;
      event.preventDefault();
      history.back();
    });
  }
}
