const storageKey = 'what-is-nearby:visits:v1';
const walkStorageKey = 'what-is-nearby:walk:v1';
const districtStorageKey = 'what-is-nearby:district:v1';
const searchRadius = 1000;
const sidebarViews = ['explore', 'planner', 'walk'];
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const compactLayout = window.matchMedia('(max-width: 820px)');
const markerDrawings = {
  'pushkin-monument': '<circle cx="8.5" cy="7" r="2.4"/><circle cx="15.5" cy="7" r="2.4"/><path d="M4 17v-1.5a4.5 4.5 0 0 1 9 0V17m0-4a4 4 0 0 1 7 2.5V17M3 18h18v2H3z"/>',
  okudzhava: '<path d="m13 10 5.7-5.7m-2-1.1 4.1 4.1m-3.1-5 4.1 4.1M11 10c-2-1-4 .3-4.3 2.2-.2 1-1.3 1-2.1 1.8a4 4 0 0 0 5.7 5.7c.8-.8.8-1.9 1.8-2.1 1.9-.3 3.2-2.3 2.2-4.3z"/><circle cx="9.7" cy="14.5" r="1"/>',
  melnikov: '<path d="M3 20V8a5 2 0 0 1 10 0v12M13 10a4 2 0 0 1 8 0v10M2 20h20M6 11h1m3 0h1m-5 4h1m3 0h1m5-2h2m-2 3h2"/>',
  tsoi: '<path d="M10 17V6l9-2v11m-9-5 9-2"/><ellipse cx="7" cy="17.5" rx="3" ry="2"/><ellipse cx="16" cy="15.5" rx="3" ry="2"/>',
  knights: '<path d="M12 3 5 6v5c0 4 3 7.5 7 10 4-2.5 7-6 7-10V6zM12 7v9m-4-5h8"/>',
  turandot: '<path d="M4 16h16c0 2.7-3.6 5-8 5s-8-2.3-8-5Zm8-1V5m0 4c-2-4-6-3-7 0m7 0c2-4 6-3 7 0m-9 4c-2-2-4-2-6 0m10 0c2-2 4-2 6 0"/>',
  'floating-bridge': '<path d="M2 14h20M5 14v5m14-5v5M3 13c4 0 5-6 9-6s5 6 9 6M2 21c2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0 2-2 3-2 5 0"/>',
  'glass-crust': '<path d="M3 19 7 9l5-4 6 4 3 10zM7 9l5 10 6-10M12 5v14M5 14h14"/>',
  'gostiny-dvor': '<path d="M2 9h20M3 20h18V9H3zm2-11 7-5 7 5M7 20v-5a2 2 0 0 1 4 0v5m2 0v-5a2 2 0 0 1 4 0v5"/>',
  'saint-basil': '<path d="M12 3v3m-3 4c0-1 1-2 3-4 2 2 3 3 3 4s-1 2-3 2-3-1-3-2Zm1 2v8m4-8v8m-9 0v-6a2 2 0 1 1 4 0v6m6 0v-6a2 2 0 1 1 4 0v6M3 20h18"/>',
  'plevna-chapel': '<path d="M12 2v4m-2-2h4M6 11l6-5 6 5v9H6Zm4 9v-5a2 2 0 0 1 4 0v5M4 20h16"/>',
  'Музей': '<path d="m3 8 9-5 9 5H3Zm2 3v6m5-6v6m4-6v6m5-6v6M3 20h18"/>',
  'Театр': '<path d="M3 5a19 19 0 0 0 13 0v5a6.5 6.5 0 0 1-13 0zm4 4h.1m4.9 0h.1M7 12a3 3 0 0 0 5 0m6-2 3-1v5a6 6 0 0 1-8 6m3-4a2.4 2.4 0 0 1 3-1"/>',
  'Кинотеатр': '<rect x="3" y="8" width="18" height="12" rx="1"/><path d="m3 8-1-3 17-3 1 4m-12-2 2 3m4-4 2 3m-6 6 5 2.5-5 2.5z"/>',
};
const placesById = new Map(places.map(place => [place.id, place]));
const elements = Object.fromEntries([
  'map', 'map-panel', 'city-label', 'manual', 'locate', 'choose-district', 'district-picker', 'district-choices',
  'location-status', 'basemap-status', 'walk-cover-image', 'cover-credit', 'cover-photo-source', 'cover-photo-license',
  'walk-stops', 'walk-status', 'walk-title', 'walk-kicker', 'explore-tab', 'planner-tab', 'explore-view', 'planner-view',
  'plan-walk', 'planner-title', 'resume-walk', 'resume-status',
  'walk-progress', 'award', 'place-card', 'place-title', 'place-meta', 'place-address',
  'place-description', 'place-entry', 'place-source', 'visit', 'free-only', 'nearby-list', 'empty',
  'place-photo', 'place-image', 'place-photo-credit', 'place-photo-source', 'place-photo-license',
  'place-audio-guide', 'place-audio', 'audio-toggle', 'audio-icon', 'audio-label', 'audio-duration',
  'audio-status', 'audio-transcript', 'audio-text', 'audio-source',
  'walk-time', 'walk-admission', 'planner-status', 'walk-options', 'planner-places', 'planner-place-list',
  'map-preview', 'map-preview-title', 'map-preview-start', 'map-preview-close', 'walk-option-template',
  'walk-tab', 'walk-view', 'open-walk', 'another-walk', 'walk-place-slot', 'explore-place-slot',
  'walk-next-label', 'session-title', 'session-status', 'session-progress', 'session-complete', 'session-stops',
].map(id => [id, document.getElementById(id)]));

const walksByDistrict = new Map(districts.map(area => [area.id, readActiveWalk(area)]));
let district = readDistrict();
let position = district.starts[0].point;
let activeWalk = walksByDistrict.get(district.id);
let selected = placesById.get(activeWalk.stops[0]);
let map;
let userMarker;
let locationRequest = 0;
let manualMode = false;
let freeOnly = false;
let sidebarView = 'explore';
let previewWalk = null;
let shownAudioGuide;
const markers = new Map();
const visits = readVisits();

function readVisits() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return new Map(Object.entries(saved).filter(([id, date]) => (
      placesById.has(id) && typeof date === 'string' && Number.isFinite(Date.parse(date))
    )));
  } catch {
    return new Map();
  }
}

function readDistrict() {
  try {
    const id = localStorage.getItem(districtStorageKey);
    return districts.find(area => area.id === id) || districts[0];
  } catch {
    return districts[0];
  }
}

function districtWalkStorageKey(area) {
  return area.id === 'arbat' ? walkStorageKey : walkStorageKey + ':' + area.id;
}

function readActiveWalk(area) {
  try {
    const saved = JSON.parse(localStorage.getItem(districtWalkStorageKey(area)));
    if (Array.isArray(saved?.stops) && saved.stops.length >= 2 && saved.stops.length <= 5
      && new Set(saved.stops).size === saved.stops.length
      && saved.stops.every(id => area.places.includes(placesById.get(id)))
      && (saved.minutes === undefined || (Number.isInteger(saved.minutes) && saved.minutes > 0))) {
      return {
        stops: saved.stops,
        minutes: saved.minutes,
        lastStop: saved.stops.includes(saved.lastStop) ? saved.lastStop : undefined,
      };
    }
  } catch {
    // A missing or unavailable saved walk falls back to the built-in walk.
  }
  return { stops: area.stops };
}

function saveActiveWalk() {
  try {
    localStorage.setItem(districtWalkStorageKey(district), JSON.stringify(activeWalk));
  } catch {
    showStatus('Браузер не смог сохранить прогулку после перезагрузки.');
  }
}

function walkReferencePoint() {
  return placesById.get(activeWalk.lastStop)?.point ?? position;
}

function nextWalkPlace() {
  if (activeWalk.minutes) {
    const nextStop = activeWalk.stops.find(id => !visits.has(id));
    return placesById.get(nextStop);
  }
  const from = walkReferencePoint();
  let next;
  let nearest = Infinity;
  for (const id of activeWalk.stops) {
    if (visits.has(id)) continue;
    const place = placesById.get(id);
    const distance = distanceBetween(from, place.point);
    if (distance < nearest) {
      next = place;
      nearest = distance;
    }
  }
  return next;
}

function distanceTo(point) {
  return distanceBetween(position, point);
}

function distanceLabel(meters) {
  if (meters < 1000) return Math.round(meters) + ' м';
  return new Intl.NumberFormat('ru', { maximumFractionDigits: 1 }).format(meters / 1000) + ' км';
}

function showStatus(message) {
  elements['location-status'].textContent = message;
}

function renderDistrict() {
  elements['city-label'].textContent = 'Москва · ' + district.name;
  elements['map-panel'].setAttribute('aria-label', 'Карта · ' + district.name);
  const { id, photo } = district.cover;
  elements['walk-cover-image'].src = 'photos/' + id + '.webp';
  elements['cover-credit'].open = false;
  setPhotoCredits(photo, elements['cover-photo-source'], elements['cover-photo-license']);
}

function districtNear(point) {
  let closest = district;
  let nearest = planningRadius;
  for (const area of districts) {
    const distance = Math.min(...area.places.map(place => distanceBetween(point, place.point)));
    if (distance < nearest) {
      closest = area;
      nearest = distance;
    }
  }
  return closest;
}

function setDistrict(area) {
  if (area === district) return;
  district = area;
  activeWalk = walksByDistrict.get(area.id);
  selected = placesById.get(activeWalk.stops[0]);
  setFreeOnly(false);
  renderDistrict();
  try {
    localStorage.setItem(districtStorageKey, district.id);
  } catch {
    // District switching is still available for this session.
  }
}

function setSidebarView(view) {
  if (view !== 'planner') setWalkPreview(null);
  sidebarView = view;
  for (const name of sidebarViews) {
    const active = name === view;
    elements[name + '-tab'].setAttribute('aria-selected', String(active));
    elements[name + '-tab'].tabIndex = active ? 0 : -1;
    elements[name + '-view'].hidden = !active;
  }
  const walking = view === 'walk';
  const slot = elements[walking ? 'walk-place-slot' : 'explore-place-slot'];
  if (elements['place-card'].parentElement !== slot) slot.append(elements['place-card']);
  if (walking) {
    selected = nextWalkPlace() ?? selected;
    if (freeOnly && selected.free !== true) setFreeOnly(false);
  }
  render();
}

function setFreeOnly(active) {
  freeOnly = active;
  elements['free-only'].checked = active;
}

function selectPlace(place, center = false) {
  const switchedView = sidebarView === 'planner'
    || (sidebarView === 'walk' && (!activeWalk.stops.includes(place.id) || !nextWalkPlace()));
  if (freeOnly && place.free !== true) setFreeOnly(false);
  selected = place;
  if (center) panMapTo(place.point);
  if (switchedView) setSidebarView('explore');
  else render();
  elements['place-title'].focus({ preventScroll: true });
  elements['place-card'].scrollIntoView({ block: 'nearest' });
}

function createPlaceRow(place, label) {
  const item = document.createElement('li');
  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('place-row');
  if (place.id === selected.id) {
    button.classList.add('active');
    button.setAttribute('aria-current', 'true');
  }
  const name = document.createElement('span');
  name.textContent = place.name;
  const detail = document.createElement('span');
  detail.textContent = label;
  button.append(name, detail);
  button.addEventListener('click', () => selectPlace(place, true));
  item.append(button);
  return item;
}

function setPhotoCredits(photo, source, license) {
  source.href = photo.source;
  source.textContent = photo.author;
  license.href = photo.licenseUrl;
  license.textContent = photo.license;
}

function renderPlacePhoto(place) {
  const figure = elements['place-photo'];
  if (figure.dataset.placeId === place.id) return;
  figure.dataset.placeId = place.id;
  const photo = place.photo;
  figure.hidden = !photo;
  elements['place-photo-credit'].open = false;
  if (!photo) {
    elements['place-image'].removeAttribute('src');
    return;
  }

  setPhotoCredits(photo, elements['place-photo-source'], elements['place-photo-license']);
  elements['place-image'].alt = photo.alt;
  elements['place-image'].src = 'photos/' + place.id + '.webp';
}

function updateAudioButton() {
  const audio = elements['place-audio'];
  const playing = !audio.paused && !audio.ended;
  const canResume = audio.currentTime > 0 && !audio.ended;
  elements['audio-icon'].textContent = playing ? '⏸' : '▶';
  elements['audio-label'].textContent = playing ? 'Пауза' : canResume ? 'Продолжить историю' : 'Послушать историю';
}

function renderPlaceAudio(guide) {
  if (shownAudioGuide === guide) return;
  shownAudioGuide = guide;
  const audio = elements['place-audio'];
  audio.pause();
  if (guide) audio.src = guide.src;
  else audio.removeAttribute('src');
  audio.load();
  elements['place-audio-guide'].hidden = !guide;
  elements['audio-status'].textContent = '';
  elements['audio-transcript'].open = false;
  updateAudioButton();
  if (!guide) return;
  elements['audio-duration'].textContent = guide.seconds + ' сек.';
  elements['audio-text'].textContent = guide.text;
  elements['audio-source'].textContent = guide.source.label;
  elements['audio-source'].href = guide.source.url;
}

function admissionLabel(place) {
  if (place.free === true) return 'Бесплатно';
  if (place.free === false) return 'По билету';
  return 'Условия уточнить';
}

function walkTitle(first, last) {
  return 'От ' + first.routeName + ' до ' + last.routeName;
}

function createWalkOption(walk, cover) {
  const title = walkTitle(walk.stops[0], walk.stops.at(-1));
  const item = elements['walk-option-template'].content.firstElementChild.cloneNode(true);
  const preview = item.querySelector('.option-preview');
  const previewText = item.querySelector('.option-preview-text');
  const image = item.querySelector('.option-image');
  if (cover?.photo) {
    image.src = 'photos/' + cover.id + '.webp';
    setPhotoCredits(cover.photo, item.querySelector('.option-credit-source'), item.querySelector('.option-credit-license'));
    image.addEventListener('error', () => { image.hidden = true; }, { once: true });
  } else {
    image.hidden = true;
    item.querySelector('.option-credit').hidden = true;
  }
  item.querySelector('.option-title').textContent = title;
  const count = walk.stops.length;
  const ticketCount = walk.stops.filter(place => place.free === false).length;
  let admission = 'условия входа уточнить';
  if (ticketCount === count) admission = 'по билету';
  else if (ticketCount > 0) admission = ticketCount + ' по билету';
  else if (walk.stops.every(place => place.free === true)) admission = 'бесплатно';
  item.querySelector('.option-meta').textContent =
    '≈ ' + walk.minutes + ' мин · ' + count + (count === 5 ? ' мест' : ' места') + ' · ' + admission;
  const list = item.querySelector('ol');
  for (const place of walk.stops) {
    const entry = document.createElement('li');
    entry.textContent = place.name + ' · ' + admissionLabel(place).toLowerCase();
    list.append(entry);
  }
  preview.disabled = !map;
  if (!map) previewText.hidden = true;
  preview.addEventListener('click', () => {
    if (previewWalk === walk) {
      setWalkPreview(null);
      frameDistrict();
      return;
    }
    setWalkPreview(walk, title, preview);
    framePoints([position, ...walk.stops.map(place => place.point)]);
    if (compactLayout.matches) {
      elements['map-preview-start'].focus({ preventScroll: true });
      elements['map-panel'].scrollIntoView({ block: 'start' });
    }
  });
  const start = item.querySelector('.option-start');
  start.setAttribute('aria-label', 'Начать прогулку · ' + title);
  start.addEventListener('click', () => startWalk(walk));
  return item;
}

function setWalkPreview(walk, title, button) {
  if (!walk && !previewWalk) return;
  const previous = elements['walk-options'].querySelector('.option-preview[aria-pressed="true"]');
  if (previous) {
    previous.setAttribute('aria-pressed', 'false');
    previous.querySelector('.option-preview-text').textContent = 'Показать на карте';
  }
  previewWalk = walk;
  elements['map-preview'].hidden = !walk;
  if (walk) {
    elements['map-preview-title'].textContent = title;
    button.setAttribute('aria-pressed', 'true');
    button.querySelector('.option-preview-text').textContent = 'Показано на карте';
  }
  for (const { marker } of markers.values()) marker.closeTooltip();
  renderMapMarkers();
}

function renderPlanner() {
  if (previewWalk) {
    setWalkPreview(null);
    frameDistrict();
  }
  const { candidates, walks, hasNearbyPlaces } = findWalkOptions(
    district.places, position, Number(elements['walk-time'].value), elements['walk-admission'].value,
  );
  let status = '';
  if (!hasNearbyPlaces) {
    status = 'Рядом с выбранной точкой пока нет мест из каталога. Выберите старт в одном из районов.';
  } else if (!candidates.length) {
    status = 'Подходящих мест нет. Попробуйте выделить больше времени или изменить условия входа.';
  } else if (!walks.length) {
    status = 'При этих условиях места можно посетить по отдельности. Чтобы объединить их в прогулку, увеличьте время.';
  }
  elements['planner-status'].textContent = status;
  elements['planner-status'].hidden = !status;
  const usedCovers = new Set();
  const cards = walks.map(walk => {
    const cover = walk.stops.find(place => place.photo && !usedCovers.has(place.id)) ?? walk.stops[0];
    usedCovers.add(cover.id);
    return createWalkOption(walk, cover);
  });
  elements['walk-options'].replaceChildren(...cards);
  elements['planner-places'].hidden = !candidates.length;
  elements['planner-place-list'].replaceChildren(...candidates.map(({ place, minutes }) => (
    createPlaceRow(place, admissionLabel(place) + ' · ≈ ' + minutes + ' мин')
  )));
}

function startWalk(walk) {
  activeWalk = { stops: walk.stops.map(place => place.id), minutes: walk.minutes };
  walksByDistrict.set(district.id, activeWalk);
  selected = walk.stops[0];
  if (freeOnly && walk.stops.some(place => place.free !== true)) setFreeOnly(false);
  saveActiveWalk();
  openWalkScreen();
  framePoints([position, ...walk.stops.map(place => place.point)]);
}

function openWalkScreen() {
  setSidebarView('walk');
  const title = elements['session-title'];
  title.focus({ preventScroll: true });
  title.scrollIntoView({ block: compactLayout.matches ? 'start' : 'nearest' });
}

function openPlanner() {
  setSidebarView('planner');
  const title = elements['planner-title'];
  title.focus({ preventScroll: true });
  title.scrollIntoView({ block: compactLayout.matches ? 'start' : 'nearest' });
}

function render() {
  const { stops, minutes } = activeWalk;
  const done = stops.filter(id => visits.has(id)).length;
  const completed = done === stops.length;
  const walking = sidebarView === 'walk';
  const title = minutes ? walkTitle(placesById.get(stops[0]), placesById.get(stops.at(-1))) : district.walkTitle;
  elements['walk-title'].textContent = title;
  elements['session-title'].textContent = title;
  elements['walk-kicker'].textContent = minutes ? 'Подобранная прогулка · ≈ ' + minutes + ' мин' : 'Готовая прогулка';
  const progress = done + ' из ' + stops.length + ' мест';
  const showResume = Boolean(minutes) || done > 0;
  elements['resume-walk'].hidden = !showResume;
  elements['resume-walk'].textContent = completed ? 'Открыть итоги прогулки' : 'Продолжить прогулку';
  elements['resume-status'].hidden = !showResume;
  elements['resume-status'].textContent = title + ' · ' + progress;
  for (const view of ['walk', 'session']) {
    const status = elements[view + '-status'];
    if (status.textContent !== progress) status.textContent = progress;
    elements[view + '-progress'].max = stops.length;
    elements[view + '-progress'].value = done;
    const origin = view === 'session' ? walkReferencePoint() : position;
    elements[view + '-stops'].replaceChildren(...stops.map(id => {
      const place = placesById.get(id);
      const label = visits.has(id) ? 'Посещено' : distanceLabel(distanceBetween(origin, place.point));
      return createPlaceRow(place, label);
    }));
  }
  elements.award.hidden = !completed;
  elements['session-complete'].hidden = !completed;
  elements['walk-place-slot'].hidden = completed;
  elements['place-card'].classList.toggle('is-walk-card', walking);
  elements['walk-next-label'].hidden = !walking;
  elements['walk-next-label'].textContent = selected === nextWalkPlace() ? 'Следующая остановка' : 'Остановка прогулки';

  elements['place-title'].textContent = selected.name;
  const from = walking ? walkReferencePoint() : position;
  const distance = distanceLabel(distanceBetween(from, selected.point)) + ' по прямой';
  elements['place-meta'].textContent = [selected.category, selected.year, distance]
    .filter(Boolean).join(' · ');
  elements['place-address'].textContent = selected.address;
  renderPlaceAudio(sidebarView === 'planner' || (walking && completed) ? undefined : selected.audioGuide);
  renderPlacePhoto(selected);
  elements['place-description'].textContent = selected.description;
  elements['place-entry'].textContent = selected.entry;
  elements['place-source'].href = selected.source;
  elements.visit.disabled = visits.has(selected.id);
  elements.visit.textContent = elements.visit.disabled ? 'Место посещено' : 'Я здесь был';

  const nearby = district.places
    .filter(place => !freeOnly || place.free === true)
    .map(place => ({ place, distance: distanceTo(place.point) }))
    .filter(({ distance }) => distance <= searchRadius)
    .sort((first, second) => first.distance - second.distance);
  elements['nearby-list'].replaceChildren(...nearby.map(({ place, distance }) => (
    createPlaceRow(place, visits.has(place.id) ? 'Посещено' : distanceLabel(distance))
  )));
  elements.empty.hidden = nearby.length > 0;
  renderMapMarkers();
}

function renderMapMarkers() {
  const stops = previewWalk ? previewWalk.stops.map(place => place.id) : activeWalk.stops;
  for (const { place, marker } of markers.values()) {
    const stop = stops.indexOf(place.id);
    const visible = district.places.includes(place)
      && (previewWalk || !freeOnly || place.free === true || (sidebarView === 'walk' && stop >= 0));
    if (visible && !map.hasLayer(marker)) marker.addTo(map);
    if (!visible && map.hasLayer(marker)) marker.remove();
    const icon = marker.getElement();
    if (!icon) continue;
    const selectedMarker = !previewWalk && place.id === selected.id;
    icon.classList.toggle('walk-stop', stop >= 0);
    icon.classList.toggle('preview-stop', Boolean(previewWalk) && stop >= 0);
    icon.classList.toggle('preview-muted', Boolean(previewWalk) && stop < 0);
    icon.classList.toggle('visited', !previewWalk && visits.has(place.id));
    icon.classList.toggle('selected', selectedMarker);
    icon.querySelector('.marker-badge').textContent = stop >= 0 ? stop + 1 : '';
    marker.setZIndexOffset(selectedMarker ? 500 : stop >= 0 ? 250 : 0);
  }
}

function updatePosition(point, status, { area = districtNear(point), center = false } = {}) {
  const sameDistrict = area === district;
  setDistrict(area);
  position = point;
  showStatus(status);
  if (sameDistrict && activeWalk.lastStop) {
    delete activeWalk.lastStop;
    saveActiveWalk();
  }
  if (sidebarView === 'walk') selected = nextWalkPlace() ?? selected;
  if (userMarker) userMarker.setLatLng(point);
  renderPlanner();
  if (center) panMapTo(point);
  render();
}

function setManualStart(point) {
  setManualMode(false);
  updatePosition(point, 'Старт отмечен на карте.');
}

function setManualMode(active) {
  manualMode = active;
  elements.manual.setAttribute('aria-pressed', String(active));
  elements.map.classList.toggle('manual', active);
}

function framePoints(points) {
  if (!map) return;
  map.fitBounds(points, { padding: [30, 30], maxZoom: 17, animate: false });
}

function panMapTo(point) {
  map?.panTo(point, reducedMotion.matches ? { animate: false } : {});
}

function frameDistrict() {
  framePoints([position, ...district.places.map(place => place.point)]);
}

function markerIcon(place) {
  const drawing = markerDrawings[place.id] || markerDrawings[place.category] || markerDrawings['Музей'];
  return L.divIcon({
    className: 'map-marker',
    html: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65"'
      + ' stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + drawing + '</svg>'
      + '<span class="marker-badge" aria-hidden="true"></span>',
    iconSize: [34, 34],
  });
}

function showBasemapStatus(message) {
  const status = elements['basemap-status'];
  if (status.textContent !== message) status.textContent = message;
  status.hidden = !message;
}

function loadMapAsset(url, stylesheet = false) {
  const asset = document.createElement(stylesheet ? 'link' : 'script');
  asset.crossOrigin = 'anonymous';
  if (stylesheet) {
    asset.rel = 'stylesheet';
    asset.href = url;
  } else {
    asset.src = url;
  }
  return new Promise((resolve, reject) => {
    const fail = () => {
      clearTimeout(timer);
      asset.remove();
      reject(new Error('Map resource unavailable'));
    };
    const timer = setTimeout(fail, 12000);
    asset.addEventListener('error', fail, { once: true });
    asset.addEventListener('load', () => {
      clearTimeout(timer);
      resolve();
    }, { once: true });
    document.head.append(asset);
  });
}

async function addBasemap() {
  if (location.protocol === 'file:') {
    showBasemapStatus('Для загрузки фона откройте страницу через локальный сервер.');
    return;
  }

  try {
    const [response] = await Promise.all([
      fetch('https://tiles.openfreemap.org/styles/positron', { signal: AbortSignal.timeout(12000) }),
      loadMapAsset('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js'),
      loadMapAsset('https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css', true),
    ]);
    if (!response.ok) throw new Error('Basemap unavailable');
    await loadMapAsset('https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.0.22/leaflet-maplibre-gl.js');
    const style = await response.json();
    // Place names, road labels and third-party POI icons are all symbol layers.
    style.layers = style.layers.filter(layer => layer.type !== 'symbol');
    const contrastPaint = {
      building: { 'fill-color': '#dce3dd', 'fill-outline-color': '#a4b0a6' },
      highway_path: { 'line-color': '#aab7ad', 'line-opacity': 1 },
      highway_minor: { 'line-color': ['match', ['get', 'class'], ['service', 'track'], '#bbc6bd', '#8d9d91'] },
      highway_major_casing: { 'line-color': '#87968b' },
      highway_major_subtle: { 'line-color': '#9ba99e' },
      highway_motorway_casing: { 'line-color': '#87968b' },
      highway_motorway_bridge_casing: { 'line-color': '#87968b' },
    };
    for (const layer of style.layers) {
      if (Object.hasOwn(contrastPaint, layer.id)) {
        layer.paint = { ...layer.paint, ...contrastPaint[layer.id] };
      }
    }
    delete style.sprite;
    delete style.glyphs;
    const layer = L.maplibreGL({ style }).addTo(map);
    map.attributionControl.addAttribution(
      '© <a href="https://openmaptiles.org/">OpenMapTiles</a>'
      + ' · © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    );
    const backgroundMap = layer.getMaplibreMap();
    let hasTileError = false;
    backgroundMap.on('error', () => {
      hasTileError = true;
      showBasemapStatus('Часть фона карты недоступна. Метки и карточки можно открыть.');
    });
    backgroundMap.once('idle', () => {
      if (!hasTileError) showBasemapStatus('');
    });
  } catch {
    showBasemapStatus('Фон карты недоступен. Метки и карточки можно открыть.');
  }
}

async function loadMap() {
  showBasemapStatus('Загружаем карту…');
  try {
    await Promise.all([
      loadMapAsset('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css', true),
      loadMapAsset('https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'),
    ]);
    initMap();
  } catch {
    showBasemapStatus('Карта недоступна. Карточки и подбор прогулки работают по списку.');
    return;
  }
  elements.manual.disabled = false;
  for (const button of elements['walk-options'].querySelectorAll('.option-preview')) {
    button.disabled = false;
    button.querySelector('.option-preview-text').hidden = false;
  }
  renderMapMarkers();
  showBasemapStatus('Загружаем фон карты…');
  await addBasemap();
}

function initMap() {
  map = L.map(elements.map, {
    zoomSnap: 0.25, zoomControl: false,
    zoomAnimation: !reducedMotion.matches, fadeAnimation: !reducedMotion.matches,
    markerZoomAnimation: !reducedMotion.matches, inertia: !reducedMotion.matches,
  }).setView(position, 16);
  L.control.zoom({ zoomInTitle: 'Приблизить', zoomOutTitle: 'Отдалить' }).addTo(map);
  map.attributionControl.setPrefix(false);
  frameDistrict();
  userMarker = L.circleMarker(position, {
    radius: 8, color: '#fff', weight: 3, fillColor: '#2175d2', fillOpacity: 1, interactive: false,
  }).addTo(map);
  for (const place of places) {
    const marker = L.marker(place.point, {
      title: place.name,
      alt: place.name,
      icon: markerIcon(place),
    });
    marker.on('add', () => {
      const icon = marker.getElement();
      icon.setAttribute('aria-label', place.name);
      icon.addEventListener('keydown', event => {
        if (event.key !== ' ') return;
        event.preventDefault();
        if (!event.repeat) icon.click();
      });
    });
    marker.on('click', () => {
      if (manualMode) setManualStart(place.point);
      else if (previewWalk) {
        if (!marker.getTooltip()) {
          const label = document.createElement('span');
          label.textContent = place.name;
          marker.bindTooltip(label, { direction: 'top' });
        }
        marker.openTooltip();
      } else selectPlace(place);
    });
    markers.set(place.id, { place, marker });
  }
  map.on('click', ({ latlng }) => {
    if (!manualMode) return;
    setManualStart([latlng.lat, latlng.lng]);
  });
}

elements.manual.addEventListener('click', () => {
  locationRequest += 1;
  setManualMode(!manualMode);
  showStatus(manualMode ? 'Нажмите на карту, чтобы отметить старт прогулки.' : 'Выбор точки отменён.');
});
elements['choose-district'].addEventListener('click', () => {
  elements['district-picker'].showModal();
});
for (const area of districts) {
  const group = document.createElement('section');
  group.className = 'district-group';
  const heading = document.createElement('h3');
  heading.textContent = area.name;
  group.append(heading);
  for (const { point, label } of area.starts) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      locationRequest += 1;
      setManualMode(false);
      updatePosition(point, 'Старт · ' + label, { area });
      frameDistrict();
      elements['district-picker'].close();
    });
    group.append(button);
  }
  elements['district-choices'].append(group);
}
elements.locate.addEventListener('click', () => {
  if (!navigator.geolocation || !window.isSecureContext) {
    showStatus('Геолокация недоступна. Выберите район или поставьте точку на карте.');
    return;
  }
  const request = ++locationRequest;
  setManualMode(false);
  showStatus('Ожидаем координаты…');
  navigator.geolocation.getCurrentPosition(({ coords }) => {
    if (request !== locationRequest) return;
    updatePosition([coords.latitude, coords.longitude], 'Старт · моя геопозиция', { center: true });
  }, () => {
    if (request !== locationRequest) return;
    showStatus('Позиция недоступна. Выберите район или поставьте точку на карте.');
  }, { timeout: 12000 });
});
for (const [index, view] of sidebarViews.entries()) {
  const tab = elements[view + '-tab'];
  tab.addEventListener('click', () => setSidebarView(view));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    const target = event.key === 'Home' ? sidebarViews[0] : event.key === 'End' ? sidebarViews.at(-1)
      : sidebarViews[(index + step + sidebarViews.length) % sidebarViews.length];
    setSidebarView(target);
    elements[target + '-tab'].focus();
  });
}
elements['walk-time'].addEventListener('change', renderPlanner);
elements['walk-admission'].addEventListener('change', renderPlanner);
elements['plan-walk'].addEventListener('click', openPlanner);
elements['resume-walk'].addEventListener('click', openWalkScreen);
elements['open-walk'].addEventListener('click', openWalkScreen);
elements['another-walk'].addEventListener('click', openPlanner);
elements['map-preview-start'].addEventListener('click', () => {
  if (previewWalk) startWalk(previewWalk);
});
elements['map-preview-close'].addEventListener('click', () => {
  const button = elements['walk-options'].querySelector('.option-preview[aria-pressed="true"]');
  setWalkPreview(null);
  frameDistrict();
  button?.focus();
});
elements['free-only'].addEventListener('change', () => {
  setFreeOnly(elements['free-only'].checked);
  if (freeOnly && selected.free !== true) {
    const freePlaces = district.places.filter(place => place.free === true)
      .sort((first, second) => distanceTo(first.point) - distanceTo(second.point));
    selected = freePlaces[0];
  }
  render();
});
elements.visit.addEventListener('click', () => {
  if (visits.has(selected.id)) return;
  visits.set(selected.id, new Date().toISOString());
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(visits)));
  } catch {
    showStatus('Браузер не смог сохранить прогресс после перезагрузки.');
  }
  if (activeWalk.stops.includes(selected.id)) {
    activeWalk.lastStop = selected.id;
    saveActiveWalk();
  }
  const walking = sidebarView === 'walk';
  const next = walking ? nextWalkPlace() : undefined;
  if (next) {
    selected = next;
    panMapTo(next.point);
  }
  render();
  if (walking) {
    const focus = elements[next ? 'place-title' : 'session-title'];
    focus.focus({ preventScroll: true });
    elements['session-title'].scrollIntoView({ block: 'nearest' });
  }
});
elements['place-image'].addEventListener('error', () => {
  elements['place-photo'].hidden = true;
});
const placeAudio = elements['place-audio'];
for (const event of ['play', 'pause', 'ended', 'emptied']) {
  placeAudio.addEventListener(event, updateAudioButton);
}
elements['audio-toggle'].addEventListener('click', async () => {
  const guide = shownAudioGuide;
  if (!guide) return;
  if (!placeAudio.paused && !placeAudio.ended) {
    placeAudio.pause();
    return;
  }
  elements['audio-status'].textContent = '';
  if (placeAudio.error) placeAudio.load();
  try {
    await placeAudio.play();
  } catch (error) {
    if (shownAudioGuide === guide && error.name !== 'AbortError') {
      elements['audio-status'].textContent = 'Не удалось воспроизвести запись. Можно открыть текст рассказа.';
      updateAudioButton();
    }
  }
});
renderDistrict();
showStatus('Старт · ' + district.starts[0].label);
render();
renderPlanner();
loadMap();
