// The page's side of the offline copy. The copy itself (sw.js) is made by the shared kit: npm run offline
// Keeps Turbo Swipe cached on iPhone 17+ Home Screen for instant offline launches,
// and reloads silently only while on the Home Screen (never mid-match!).
let updateReady = false;

export function initOfflinePwa(isOnHomeScreen: () => boolean): void {
  if (!('serviceWorker' in navigator) || !import.meta.env.PROD) return;
  const sw = navigator.serviceWorker;
  const hadController = !!sw.controller;

  const trySwap = () => {
    if (updateReady && isOnHomeScreen()) {
      updateReady = false;
      location.reload();
    }
  };

  sw.addEventListener('controllerchange', () => {
    if (hadController) {
      updateReady = true;
      trySwap();
    }
  });

  sw.register('./sw.js')
    .then((reg) => {
      const check = () => {
        if (!document.hidden) {
          reg.update().catch(() => {});
          trySwap();
        }
      };
      check();
      document.addEventListener('visibilitychange', check);
    })
    .catch(() => {});
}
