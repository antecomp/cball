import './style.css'

const bottom = document.getElementById('bottom') as HTMLDivElement;
const top    = document.getElementById('top')    as HTMLDivElement;

let showingTop = false;
let transitionToken = 0;
const imageCache = new Map<string, Promise<void>>();

function preloadImage(url: string): Promise<void> {
  const cached = imageCache.get(url);
  if (cached) return cached;

  const img = new Image();
  img.src = url;

  const pending = typeof img.decode === 'function'
    ? img.decode().catch(() => undefined)
    : new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
    });

  imageCache.set(url, pending);
  return pending;
}

export async function transitionTo(url: string) {
  const token = ++transitionToken;
  const fadeOutTop = showingTop;
  const hiddenLayer = fadeOutTop ? bottom : top;

  await preloadImage(url);
  if (token !== transitionToken) return;

  hiddenLayer.style.backgroundImage = `url("${url}")`;

  // Split image swap and opacity change across frames for Safari stability.
  requestAnimationFrame(() => {
    if (token !== transitionToken) return;
    requestAnimationFrame(() => {
      if (token !== transitionToken) return;
      top.style.opacity = fadeOutTop ? "0" : "1";
      showingTop = !fadeOutTop;
    });
  });
}

const controlsContainer = document.getElementById('controls') as HTMLDivElement;
for(const mode of ['them.png', 'them2.png', 'them3.png']) {
  const btn = document.createElement('button');
  btn.textContent = mode;
  btn.onclick = () => transitionTo(mode);
  controlsContainer.appendChild(btn);
}


transitionTo('them.png')

setTimeout(() => transitionTo('them2.png'), 2000);

setTimeout(() => transitionTo('them3.png'), 3000);

setTimeout(() => transitionTo('them.png'), 4000);
