// Only count YouTube campaign arrivals. Never send a URL, referrer or user identifier.
(() => {
  if (window.signalVisitReady || navigator.webdriver || navigator.globalPrivacyControl) return;
  const q = new URLSearchParams(location.search);
  if (q.get('utm_source') !== 'youtube') return;
  const qr = q.get('utm_medium') === 'qr' && q.get('utm_campaign') === 'five_fandoms';
  const code = q.get('utm_content') || '';
  if (qr ? !/^20\d\d-\d\d-\d\d$/.test(code) :
      q.get('utm_campaign') !== 'signal' || !/^[0-9a-f]{16}$/.test(code)) return;
  const target = {'/five':'five','/calendar':'calendar','/store':'store',
    '/store/books.html':'books','/store/music.html':'music','':'home'}[location.pathname.replace(/\/$/,'')];
  if (!target) return;
  window.signalVisitReady = true;
  function count(action) {
    fetch('https://checkout.nullrecords.com/signal/arrival', {
      method:'POST', mode:'no-cors', credentials:'omit', keepalive:true, referrerPolicy:'origin',
      body:code+' '+(qr?'qr':'link')+' '+action
    }).catch(()=>{});
  }
  if (performance.getEntriesByType('navigation')[0]?.type !== 'navigate') return;
  count(target);
  if (target === 'five') document.addEventListener('click',e=>{
    const id=e.target.closest('a')?.id;
    if (['open','paper','shop','watch'].includes(id)) count(id);
  });
})();
