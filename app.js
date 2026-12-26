(() => {
  if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;

  const installed = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches;
  if (installed && screen.orientation?.lock) {
    screen.orientation.lock('landscape').catch(() => {});
  }

  function notify(message) {
    const notice = document.createElement('div');
    notice.setAttribute('role', 'status');
    notice.style.cssText = 'position:fixed;z-index:10;bottom:24px;left:50%;transform:translateX(-50%);width:max-content;max-width:90%;padding:12px 20px;border-radius:20px;background:#242323;color:white;font-size:14px;line-height:1.55;text-align:center;word-break:keep-all;pointer-events:none';
    document.body.append(notice);
    notice.textContent = message;
    setTimeout(() => notice.remove(), 4000);
  }

  async function enableOffline() {
    const firstVisit = !navigator.serviceWorker.controller;
    const registration = await navigator.serviceWorker.register('./sw.js', {
      scope: './', updateViaCache: 'none'
    });
    if (!firstVisit) return;
    const worker = registration.installing;
    worker?.addEventListener('statechange', () => {
      if (worker.state === 'redundant' && !registration.active) {
        notify('저장하지 못했어요. 인터넷에 연결한 뒤 새로고침해 주세요.');
      }
    });
    await navigator.serviceWorker.ready;
    notify('오프라인에서도 풍덩 소개를 볼 수 있어요.');
  }

  enableOffline().catch(() => {
    if (!navigator.serviceWorker.controller) notify('오프라인 저장을 위해 인터넷 연결을 확인해 주세요.');
  });
})();
