import './style.css'

const bottom = document.getElementById('bottom') as HTMLDivElement;
const top    = document.getElementById('top')    as HTMLDivElement;

let showingTop = false;

export function transitionTo(url: string) {
  if (showingTop) {
    bottom.style.backgroundImage = `url("${url}")`;
    top.style.opacity = "0";
  } else {
    top.style.backgroundImage = `url("${url}")`;
    top.style.opacity = "1";
  }

  showingTop = !showingTop;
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