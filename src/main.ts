import './style.css';

type Moon = { key: string; name: string; numeral: string; distance: number; period: number; color: string; surface: string; description: string; fact: string };
const moons: Moon[] = [
  { key: 'io', name: 'Io', numeral: 'I', distance: 421800, period: 1.769138, color: '#f2a64e', surface: 'MUNDO VULCÂNICO', description: 'Io é o corpo com maior atividade vulcânica conhecido no Sistema Solar. A forte influência gravitacional de Júpiter e das outras luas aquece seu interior.', fact: 'O corpo mais vulcânico conhecido' },
  { key: 'europa', name: 'Europa', numeral: 'II', distance: 671100, period: 3.551181, color: '#b8d3d1', surface: 'GELO E OCEANO', description: 'Europa tem uma crosta de gelo e fortes evidências de um oceano salgado sob a superfície. É um dos lugares mais promissores para buscar ambientes habitáveis.', fact: 'Um oceano pode existir sob o gelo' },
  { key: 'ganymede', name: 'Ganimedes', numeral: 'III', distance: 1070400, period: 7.154553, color: '#c5a77c', surface: 'A MAIOR LUA', description: 'Ganimedes é a maior lua do Sistema Solar — maior que o planeta Mercúrio. É também a única lua conhecida com seu próprio campo magnético.', fact: 'Maior lua do Sistema Solar' },
  { key: 'callisto', name: 'Calisto', numeral: 'IV', distance: 1882700, period: 16.689017, color: '#9f8b78', surface: 'CRATERAS ANTIGAS', description: 'A superfície antiga e repleta de crateras de Calisto guarda registros de impactos ao longo de bilhões de anos. Sua órbita fica mais distante das outras luas galileanas.', fact: 'Uma das superfícies mais crateradas' },
];
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
<header class="topbar"><a class="brand" href="#top" aria-label="Jupy início"><img src="/assets/jupy-logo.png" alt="Júpiter e suas quatro luas"/><span>jupy<span class="dot">.</span></span></a><nav><a href="#simulator">Simulador</a><a href="#moons">As luas</a><a href="#facts">Júpiter</a></nav><span class="status"><i></i> SISTEMA JOVIANO</span></header>
<main id="top"><section class="hero"><div class="hero-copy"><div class="eyebrow"><span>01</span> / UM SISTEMA EM MINIATURA</div><h1>Quatro luas.<br/><em>Um gigante.</em></h1><p>Júpiter tem sua própria família de mundos. Observe as órbitas de Io, Europa, Ganimedes e Calisto e descubra o que torna cada uma especial.</p><a class="button" href="#simulator">Explorar as órbitas <span>↘</span></a><div class="hero-stats"><div><strong>4 <small>luas</small></strong><span>GALILEANAS</span></div><div><strong>1,77 <small>dias</small></strong><span>ÓRBITA MAIS RÁPIDA</span></div><div><strong>16,69 <small>dias</small></strong><span>ÓRBITA MAIS LONGA</span></div></div></div><div class="hero-visual"><div class="nebula"></div><div class="jupiter-art"><img src="/assets/jupy-logo.png" alt="Ilustração de Júpiter com suas luas"/></div><div class="hero-orbit"></div><div class="hero-label"><b>JÚPITER</b><span>o maior planeta do Sistema Solar</span></div><div class="hero-note">IO · EUROPA · GANIMEDES · CALISTO</div></div></section>
<section class="simulator section" id="simulator"><div class="section-head"><div><div class="eyebrow"><span>02</span> / SIMULADOR ORBITAL</div><h2>As luas em<br/><em>movimento.</em></h2></div><p>Avance o relógio do sistema e veja cada satélite percorrer sua órbita. Os períodos orbitais guiam uma simulação circular simplificada.</p></div><div class="sim-card"><div class="sim-top"><div><span class="small-label">TEMPO NO SISTEMA</span><strong><output id="dayOutput">0,00</output> <small>dias terrestres</small></strong></div><button id="playButton" class="play-button" type="button" aria-label="Iniciar animação">▶ <span>Reproduzir</span></button></div><div class="orbit-stage"><div class="space-dots"></div><svg class="orbit-map" viewBox="0 0 1000 500" role="img" aria-label="Simulação das quatro luas orbitando Júpiter"><ellipse class="orbit-path" cx="500" cy="250" rx="125" ry="65"/><ellipse class="orbit-path" cx="500" cy="250" rx="205" ry="110"/><ellipse class="orbit-path" cx="500" cy="250" rx="290" ry="156"/><ellipse class="orbit-path" cx="500" cy="250" rx="385" ry="205"/><g class="jupiter-core"><circle cx="500" cy="250" r="46"/><ellipse cx="500" cy="267" rx="11" ry="7"/></g><circle class="moon-dot moon-io" r="8"/><circle class="moon-dot moon-europa" r="7"/><circle class="moon-dot moon-ganymede" r="9"/><circle class="moon-dot moon-callisto" r="8"/></svg><div class="stage-label label-io">IO <i></i></div><div class="stage-label label-europa">EUROPA <i></i></div><div class="stage-label label-ganymede">GANIMEDES <i></i></div><div class="stage-label label-callisto">CALISTO <i></i></div><div class="stage-caption">DISTÂNCIAS E TAMANHOS SEM ESCALA</div></div><div class="time-control"><input id="timeRange" type="range" min="0" max="16.69" step="0.01" value="0" aria-label="Tempo da simulação em dias terrestres"/><div class="range-labels"><span>Dia 0</span><span>16,69 dias</span></div></div></div></section>
<section class="moons section" id="moons"><div class="section-head"><div><div class="eyebrow"><span>03</span> / SATÉLITES GALILEANOS</div><h2>Quatro mundos<br/><em>para conhecer.</em></h2></div><p>Selecione uma lua para explorar seus dados orbitais e um fato que a torna única.</p></div><div class="moon-explorer"><div class="moon-list" role="tablist" aria-label="Luas de Júpiter">${moons.map((m,i)=>`<button class="moon-tab ${i===0?'active':''}" role="tab" aria-selected="${i===0}" data-moon="${m.key}" style="--moon:${m.color}"><span class="moon-symbol"></span><span class="moon-tab-copy"><b>${m.name}</b><small>GALILEANA ${m.numeral}</small></span><span class="tab-arrow">↗</span></button>`).join('')}</div><article class="moon-detail" role="tabpanel"><div class="moon-art"><div class="moon-globe" id="moonGlobe"></div><div class="moon-art-label">SATÉLITE NATURAL<br/>DE JÚPITER</div></div><div class="moon-copy"><div class="eyebrow" id="moonSurface">MUNDO VULCÂNICO</div><h3 id="moonName">Io</h3><p id="moonDescription">Io é o corpo com maior atividade vulcânica conhecido no Sistema Solar. A forte influência gravitacional de Júpiter e das outras luas aquece seu interior.</p><div class="moon-data"><div><span>SEMIEIXO MAIOR</span><b id="moonDistance">421.800 <small>km</small></b></div><div><span>PERÍODO ORBITAL</span><b id="moonPeriod">1,769 <small>dias</small></b></div></div><div class="moon-fact"><span>✦</span><b id="moonFact">Mais de 400 vulcões conhecidos</b></div></div></article></div></section>
<section class="facts-strip" id="facts"><div><span>01</span><b>Dia curto</b><small>Júpiter gira em cerca de 9,9 horas</small></div><div><span>02</span><b>Grande Mancha Vermelha</b><small>Uma tempestade gigantesca</small></div><div><span>03</span><b>Gigante gasoso</b><small>Sem uma superfície sólida definida</small></div><div><span>04</span><b>Descoberta em 1610</b><small>Galileu observou as quatro grandes luas</small></div></section><section class="closing"><img src="/assets/jupy-logo.png" alt=""/><div><span>UMA JANELA PARA O SISTEMA JOVIANO</span><b>Quatro luas, infinitas perguntas.</b></div><span class="family">PARTE DA FAMÍLIA SUNNY ☀︎ ☾ 🌍 ♀︎ ☿ ♂︎</span></section></main><footer><a class="brand footer-brand" href="#top"><img src="/assets/jupy-logo.png" alt=""/><span>jupy<span class="dot">.</span></span></a><span>Exploração espacial com curiosidade.</span><a href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/joviansatfact.html" target="_blank" rel="noreferrer">Dados: NASA NSSDC ↗</a></footer>`;

const fmt = (n: number, digits = 2) => n.toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const dayRange = document.querySelector<HTMLInputElement>('#timeRange')!;
const dayOutput = document.querySelector<HTMLOutputElement>('#dayOutput')!;
const orbitRadii = [125,205,290,385];
const moonKeys = ['io','europa','ganymede','callisto'];
let playing = false; let frameId = 0; let lastFrame = 0;
function updateOrbits() {
  const day = Number(dayRange.value); dayOutput.value = fmt(day);
  moons.forEach((moon,index) => {
    const phase = (day / moon.period) * Math.PI * 2 + index * 0.8;
    const x = 500 + orbitRadii[index] * Math.cos(phase);
    const y = 250 + orbitRadii[index] * 0.532 * Math.sin(phase);
    const dot = document.querySelector<SVGCircleElement>(`.moon-${moonKeys[index]}`)!;
    dot.setAttribute('cx', String(x)); dot.setAttribute('cy', String(y));
  });
}
function animate(now: number) {
  if (!playing) return;
  if (!lastFrame) lastFrame = now;
  const elapsed = (now - lastFrame) / 1000; lastFrame = now;
  const next = Number(dayRange.value) + elapsed * 0.65;
  dayRange.value = String(next > 16.69 ? 0 : next); updateOrbits(); frameId = requestAnimationFrame(animate);
}
const playButton = document.querySelector<HTMLButtonElement>('#playButton')!;
playButton.addEventListener('click', () => {
  playing = !playing; playButton.innerHTML = playing ? 'Ⅱ <span>Pausar</span>' : '▶ <span>Reproduzir</span>'; playButton.setAttribute('aria-label', playing ? 'Pausar animação' : 'Iniciar animação');
  if (playing) { lastFrame = 0; frameId = requestAnimationFrame(animate); } else { cancelAnimationFrame(frameId); }
});
dayRange.addEventListener('input', updateOrbits); updateOrbits();

document.querySelectorAll<HTMLButtonElement>('.moon-tab').forEach((tab) => tab.addEventListener('click', () => {
  const moon = moons.find((item) => item.key === tab.dataset.moon); if (!moon) return;
  document.querySelectorAll('.moon-tab').forEach((item) => { item.classList.remove('active'); item.setAttribute('aria-selected','false'); });
  tab.classList.add('active'); tab.setAttribute('aria-selected','true');
  document.querySelector<HTMLElement>('#moonSurface')!.textContent = moon.surface;
  document.querySelector<HTMLElement>('#moonName')!.textContent = moon.name;
  document.querySelector<HTMLElement>('#moonDescription')!.textContent = moon.description;
  document.querySelector<HTMLElement>('#moonDistance')!.innerHTML = `${Math.round(moon.distance).toLocaleString('pt-BR')} <small>km</small>`;
  document.querySelector<HTMLElement>('#moonPeriod')!.innerHTML = `${fmt(moon.period,3)} <small>dias</small>`;
  document.querySelector<HTMLElement>('#moonFact')!.textContent = moon.fact;
  document.querySelector<HTMLElement>('#moonGlobe')!.style.setProperty('--moon',moon.color);
}));
