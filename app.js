const $ = id => document.getElementById(id);

let currentLang = localStorage.getItem('lang') || 'ar';
let userName = localStorage.getItem('name') || '';
let selectedCountry = null;
let hovered = null;
let countryFeatures = [];
const labelEls = [];

const langInfo = () => LANGS.find(l => l.code === currentLang) || LANGS[0];
const t = key => (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
const pick = obj => obj[currentLang] || obj.en;
const countryName = p => p[langInfo().nameField] || p.NAME_EN || p.NAME;

/* ---- Speech ---- */
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.cancel();
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang.toLowerCase().startsWith(currentLang));
  text.split(/(?<=[.!?])\s+/).filter(Boolean).forEach(chunk => {
    const u = new SpeechSynthesisUtterance(chunk);
    u.lang = langInfo().speech;
    if (voice) u.voice = voice;
    u.rate = 0.95;
    speechSynthesis.speak(u);
  });
}

function stopSpeaking() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

/* ---- Globe ---- */
const globe = Globe()(document.getElementById('globe'))
  .globeImageUrl('https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg')
  .bumpImageUrl('https://unpkg.com/three-globe/example/img/earth-topology.png')
  .backgroundImageUrl('https://unpkg.com/three-globe/example/img/night-sky.png')
  .htmlLat(d => d.lat)
  .htmlLng(d => d.lng)
  .htmlAltitude(0.01)
  .htmlElement(d => {
    const el = document.createElement('div');
    el.className = 'country-label';
    el.textContent = countryName(d.props);
    labelEls.push({ el, props: d.props });
    return el;
  })
  .pointLat('lat')
  .pointLng('lng')
  .pointColor(() => '#ffc400')
  .pointAltitude(0.03)
  .pointRadius(0.35)
  .pointLabel(d => '<b>' + pick(d.name) + '</b>')
  .onPointClick(d => openLandmark(d));

globe.controls().autoRotate = true;
globe.controls().autoRotateSpeed = 0.5;

globe.pointsData(
  Object.entries(LANDMARKS).flatMap(([code, list]) => list.map(lm => ({ ...lm, code })))
);

function getCenter(geom) {
  const polys = geom.type === 'Polygon' ? [geom.coordinates] : geom.coordinates;
  let best = null, bestArea = -1;
  polys.forEach(p => {
    let minX = 180, maxX = -180, minY = 90, maxY = -90;
    p[0].forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
    const area = (maxX - minX) * (maxY - minY);
    if (area > bestArea) {
      bestArea = area;
      best = { lng: (minX + maxX) / 2, lat: (minY + maxY) / 2 };
    }
  });
  return best;
}

const capColor = d =>
  d === selectedCountry ? 'rgba(255, 196, 0, 0.5)'
  : d === hovered ? 'rgba(255, 196, 0, 0.35)'
  : 'rgba(255, 255, 255, 0.05)';

function refreshColors() {
  globe.polygonCapColor(d => capColor(d));
}

fetch('https://raw.githubusercontent.com/vasturiano/globe.gl/master/example/datasets/ne_110m_admin_0_countries.geojson')
  .then(res => res.json())
  .then(data => {
    countryFeatures = data.features.filter(f => f.properties.ADM0_A3 !== 'ATA');
    countryFeatures.forEach(f => { f._center = getCenter(f.geometry); });

    globe
      .polygonsData(countryFeatures)
      .polygonCapColor(d => capColor(d))
      .polygonSideColor(() => 'rgba(0, 0, 0, 0)')
      .polygonStrokeColor(() => 'rgba(255, 255, 255, 0.4)')
      .polygonLabel(({ properties }) => '<b style="font-size:16px">' + countryName(properties) + '</b>')
      .onPolygonHover(polygon => { hovered = polygon; refreshColors(); })
      .onPolygonClick(polygon => selectCountry(polygon));

    globe.htmlElementsData(
      countryFeatures.map(f => ({ lat: f._center.lat, lng: f._center.lng, props: f.properties }))
    );
  });
  /* ---- Select country / landmark ---- */
function selectCountry(feature, speakName = true) {
  selectedCountry = feature;
  refreshColors();
  globe.controls().autoRotate = false;
  globe.pointOfView({ lat: feature._center.lat, lng: feature._center.lng, altitude: 1.4 }, 1000);
  renderInfo(feature);
  $('info').classList.remove('hidden');
  if (speakName) speak(countryName(feature.properties));
}

function openLandmark(lm) {
  const feature = countryFeatures.find(f => f.properties.ADM0_A3 === lm.code);
  if (feature) selectCountry(feature, false);
globe.pointOfView({ lat: feature._center.lat, lng: feature._center.lng, altitude: isSmall() ? 2.2 : 1.4 }, 1000);  speak(pick(lm.name) + '. ' + pick(lm.desc));
}

function renderInfo(feature) {
  const code = feature.properties.ADM0_A3;
  $('country-name').textContent = countryName(feature.properties);
  $('lm-title').textContent = t('landmarks');
  $('stop-btn').textContent = t('stop');

  const list = $('lm-list');
  list.innerHTML = '';
  const items = LANDMARKS[code] || [];

  if (!items.length) {
    const p = document.createElement('p');
    p.className = 'none';
    p.textContent = t('none');
    list.appendChild(p);
    return;
  }

  items.forEach(lm => {
    const card = document.createElement('div');
    card.className = 'lm-card';
    const h = document.createElement('h4');
    h.textContent = pick(lm.name);
    const p = document.createElement('p');
    p.textContent = pick(lm.desc);
    const s = document.createElement('span');
    s.textContent = t('listen');
    card.append(h, p, s);
    card.onclick = () => openLandmark({ ...lm, code });
    list.appendChild(card);
  });
}
/* ---- Language and UI ---- */
function applyUI() {
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

  $('w-title').textContent = t('title');
  $('w-choose').textContent = t('choose');
  $('name-input').placeholder = t('namePlaceholder');
  $('start-btn').textContent = t('start');
  $('hint').textContent = t('hint');
  $('s-title').textContent = t('settings');
  $('s-lang-label').textContent = t('language');
  $('s-name-label').textContent = t('yourName');
  $('s-close').textContent = t('close');

  labelEls.forEach(({ el, props }) => { el.textContent = countryName(props); });

  if (selectedCountry) renderInfo(selectedCountry);

  document.querySelectorAll('#lang-buttons button').forEach(b => {
    b.classList.toggle('active', b.dataset.code === currentLang);
  });
  $('lang-select').value = currentLang;
}

function setLang(code) {
  currentLang = code;
  localStorage.setItem('lang', code);
  applyUI();
}

LANGS.forEach(l => {
  const b = document.createElement('button');
  b.textContent = l.label;
  b.dataset.code = l.code;
  b.onclick = () => setLang(l.code);
  $('lang-buttons').appendChild(b);

  const o = document.createElement('option');
  o.value = l.code;
  o.textContent = l.label;
  $('lang-select').appendChild(o);
});

/* ---- Events ---- */
function startJourney() {
  const name = $('name-input').value.trim();
  if (!name) {
    $('name-input').focus();
    $('name-input').placeholder = t('enterName');
    return;
  }
  userName = name;
  localStorage.setItem('name', name);
  $('name-edit').value = name;
  $('welcome').classList.add('hidden');
  $('hint').classList.remove('hidden');
  speak(t('greet').replace('{name}', userName));
}

$('start-btn').onclick = startJourney;
$('name-input').addEventListener('keydown', e => { if (e.key === 'Enter') startJourney(); });

$('settings-btn').onclick = () => $('settings').classList.toggle('hidden');
$('s-close').onclick = () => $('settings').classList.add('hidden');
$('lang-select').onchange = e => setLang(e.target.value);
$('name-edit').onchange = e => {
  const v = e.target.value.trim();
  if (v) { userName = v; localStorage.setItem('name', v); }
};

$('info-close').onclick = () => {
  $('info').classList.add('hidden');
  stopSpeaking();
  selectedCountry = null;
  refreshColors();
};
$('stop-btn').onclick = stopSpeaking;

$('name-input').value = userName;
$('name-edit').value = userName;
/* ---- Responsive ---- */
function resizeGlobe() {
  globe.width(window.innerWidth).height(window.innerHeight);
}
window.addEventListener('resize', resizeGlobe);
window.addEventListener('orientationchange', () => setTimeout(resizeGlobe, 250));
globe.renderer().setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
resizeGlobe();

const isSmall = () => window.innerWidth < 600;
applyUI();