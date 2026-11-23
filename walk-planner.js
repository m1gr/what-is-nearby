const planningRadius = 1500;
const walkingMetersPerMinute = 75;
const streetDetourFactor = 1.25;

function distanceBetween(from, to) {
  const radians = Math.PI / 180;
  const latDelta = (to[0] - from[0]) * radians;
  const lngDelta = (to[1] - from[1]) * radians;
  const a = Math.sin(latDelta / 2) ** 2
    + Math.cos(from[0] * radians) * Math.cos(to[0] * radians) * Math.sin(lngDelta / 2) ** 2;
  return 12742000 * Math.asin(Math.min(1, Math.sqrt(a)));
}

function estimatedWalkingMinutes(distance) {
  return Math.ceil(distance * streetDetourFactor / walkingMetersPerMinute);
}

function findWalkOptions(catalog, start, timeLimit, admission) {
  const nearby = catalog
    .map(place => ({ place, distance: distanceBetween(start, place.point) }))
    .filter(({ distance }) => distance <= planningRadius);
  const candidates = nearby
    .filter(({ place }) => admission === 'any' || place.free === (admission === 'free'))
    .map(candidate => ({
      ...candidate,
      minutes: estimatedWalkingMinutes(candidate.distance) + candidate.place.visitMinutes,
    }))
    .filter(({ minutes }) => minutes <= timeLimit)
    .sort((first, second) => first.distance - second.distance);

  // Try each suitable place as the first stop. Keep the quickest order when two options visit the same places.
  const distinctWalks = new Map();
  for (const first of candidates) {
    const stops = [first.place];
    let minutes = first.minutes;
    const remaining = candidates.map(candidate => candidate.place).filter(place => place !== first.place);
    while (stops.length < 5) {
      const from = stops.at(-1).point;
      const next = remaining
        .map(place => {
          const distance = distanceBetween(from, place.point);
          return { place, distance, minutes: estimatedWalkingMinutes(distance) + place.visitMinutes };
        })
        .filter(step => minutes + step.minutes <= timeLimit)
        .sort((a, b) => a.distance - b.distance)[0];
      if (!next) break;
      stops.push(next.place);
      minutes += next.minutes;
      remaining.splice(remaining.indexOf(next.place), 1);
      const key = stops.map(place => place.id).sort().join(',');
      if (!distinctWalks.has(key) || minutes < distinctWalks.get(key).minutes) {
        distinctWalks.set(key, { stops: [...stops], minutes });
      }
    }
  }
  const walks = Array.from(distinctWalks.values())
    .sort((first, second) => second.stops.length - first.stops.length || first.minutes - second.minutes)
    .slice(0, 3);
  return { candidates, walks, hasNearbyPlaces: nearby.length > 0 };
}
