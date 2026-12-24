"use strict";

/* =========================================
   SOLAR SYSTEM 10/10
   PART 1 — CONFIGURATION & DATA
========================================= */

const CONFIG = Object.freeze({
  VERSION: "2.0.0",

  SPEED: {
  MIN: 0.1,
  MAX: 10,
  STEP: 0.1
},

  MAX_DPR: 2,
  MIN_ZOOM: 0.4,
  MAX_ZOOM: 4,

  TARGET_FPS: 60,
  MAX_DELTA_TIME: 0.05,

  DAYS_PER_SECOND: 30,

  STAR_COUNT: 240,
  ASTEROID_COUNT: 300,

  MOBILE_BREAKPOINT: 820,

  COLORS: {
    background: "#020617",
    stars: "#e2e8f0",
    orbit: "rgba(148,163,184,0.16)",
    selectedOrbit: "rgba(56,189,248,0.65)",
    comet: "#e0f2fe"
  },

  CAMERA: {
    MOBILE_OFFSET: 0.09,
    MOBILE_ORBIT_RATIO: 0.43,
    DESKTOP_ORBIT_RATIO: 0.46
  }
});

/* =========================================
   INTERNATIONALIZATION
========================================= */

const I18N = Object.freeze({

  sr: {
    docTitle: "Sunčev sistem",
    title: "Sunčev sistem",
    subtitle: "Istražite naš kosmički dom",

    menuOpen: "☰ Kontrole",
    menuClose: "✕ Zatvori",

    pause: "Pauza",
    resume: "Nastavi",

    orbitsOn: "Orbite: UKLJ",
    orbitsOff: "Orbite: ISKLJ",

    trailsOn: "Tragovi: UKLJ",
    trailsOff: "Tragovi: ISKLJ",

    labelsOn: "Oznake: UKLJ",
    labelsOff: "Oznake: ISKLJ",

    beltOn: "Asteroidi: UKLJ",
    beltOff: "Asteroidi: ISKLJ",

    cometOn: "Kometa: UKLJ",
    cometOff: "Kometa: ISKLJ",

    followOn: "Fokus: UKLJ",
    followOff: "Fokus: ISKLJ",

    infoOn: "Kartica: UKLJ",
    infoOff: "Kartica: ISKLJ",

    focusSelectLabel: "Planeta:",
    resetView: "Resetuj prikaz",

    scaleLabel: "Skala:",
    optVisual: "Vizuelna (pregledna)",
    optAu: "Proporcionalna AJ",

    speedLabel: "Brzina:",
    langToggle: "EN",

    clockPrefix: "Proteklo vreme:",
    daysUnit: "zemaljskih dana",
    yearsUnit: "god.",

    auUnit: "AJ",

    labelAu: "Velika poluosa:",
    labelDist: "Trenutna distanca:",
    labelDiameter: "Prečnik:",
    labelPeriod: "Orbitalni period:",
    labelEcc: "Ekscentricitet:",

    terrestrial: "Terestrička planeta",
    gasGiant: "Gasoviti džin",
    iceGiant: "Ledeni džin",

    daysShort: "d",
    daysWord: "dana",
    yearsShort: "god.",

    cometName: "Kometa Hale-Bopp (stil)",

    lgSun: "Sunce",
    lgPlanets: "Planete (8)",
    lgBelt: "Glavni pojas asteroida",
    lgComet: "Kometa"
  },

  en: {
    docTitle: "Solar System",
    title: "Solar System",
    subtitle: "Explore our cosmic home",

    menuOpen: "☰ Controls",
    menuClose: "✕ Close",

    pause: "Pause",
    resume: "Resume",

    orbitsOn: "Orbits: ON",
    orbitsOff: "Orbits: OFF",

    trailsOn: "Trails: ON",
    trailsOff: "Trails: OFF",

    labelsOn: "Labels: ON",
    labelsOff: "Labels: OFF",

    beltOn: "Asteroids: ON",
    beltOff: "Asteroids: OFF",

    cometOn: "Comet: ON",
    cometOff: "Comet: OFF",

    followOn: "Follow: ON",
    followOff: "Follow: OFF",

    infoOn: "Card: ON",
    infoOff: "Card: OFF",

    focusSelectLabel: "Planet:",
    resetView: "Reset view",

    scaleLabel: "Scale:",
    optVisual: "Visual (clear view)",
    optAu: "Proportional AU",

    speedLabel: "Speed:",
    langToggle: "SR",

    clockPrefix: "Elapsed time:",
    daysUnit: "Earth days",
    yearsUnit: "yrs",

    auUnit: "AU",

    labelAu: "Semi-major axis:",
    labelDist: "Current distance:",
    labelDiameter: "Diameter:",
    labelPeriod: "Orbital period:",
    labelEcc: "Eccentricity:",

    terrestrial: "Terrestrial planet",
    gasGiant: "Gas giant",
    iceGiant: "Ice giant",

    daysShort: "d",
    daysWord: "days",
    yearsShort: "yrs",

    cometName: "Hale-Bopp style comet",

    lgSun: "Sun",
    lgPlanets: "Planets (8)",
    lgBelt: "Main asteroid belt",
    lgComet: "Comet"
  }

});

/* =========================================
   PLANET DATA
   Distances in AU
   Periods in Earth days
   Angles in radians
========================================= */

const PLANETS = [

  {
    id: "mercury",

    name: {
      sr: "Merkur",
      en: "Mercury"
    },

    typeKey: "terrestrial",

    desc: {
      sr: "Najmanja planeta Sunčevog sistema i najbliža Suncu.",
      en: "The smallest planet and the closest to the Sun."
    },

    au: 0.387098,
    periodDays: 87.969,
    eccentricity: 0.20563,

    diameterKm: "4,879 km",

    radiusPx: 5.2,
    visualOrbitPx: 54,

    inclination: 0.1223,
    perihelionAngle: 0.0,

    palette: [
      "#d6d3d1",
      "#78716c",
      "#292524"
    ],

    angle: 0.4
  },

  {
    id: "venus",

    name: {
      sr: "Venera",
      en: "Venus"
    },

    typeKey: "terrestrial",

    desc: {
      sr: "Planeta sa veoma gustom atmosferom i ekstremnim efektom staklene bašte.",
      en: "A planet with a dense atmosphere and an extreme greenhouse effect."
    },

    au: 0.723332,
    periodDays: 224.701,
    eccentricity: 0.00677,

    diameterKm: "12,104 km",

    radiusPx: 8.5,
    visualOrbitPx: 85,

    inclination: 0.0592,
    perihelionAngle: 0.0,

    palette: [
      "#fef08a",
      "#eab308",
      "#854d0e"
    ],

    angle: 1.7
  },

  {
    id: "earth",

    name: {
      sr: "Zemlja",
      en: "Earth"
    },

    typeKey: "terrestrial",

    desc: {
      sr: "Jedina trenutno poznata planeta sa životom i tečnom vodom na površini.",
      en: "The only currently known planet with life and liquid surface water."
    },

    au: 1.000000,
    periodDays: 365.256,
    eccentricity: 0.01671,

    diameterKm: "12,742 km",

    radiusPx: 9.2,
    visualOrbitPx: 119,

    inclination: 0.00005,
    perihelionAngle: 0.0,

    palette: [
      "#7dd3fc",
      "#2563eb",
      "#0f172a"
    ],

    isEarth: true,
    angle: 3.1
  },

  {
    id: "mars",

    name: {
      sr: "Mars",
      en: "Mars"
    },

    typeKey: "terrestrial",

    desc: {
      sr: "Crvena planeta poznata po ogromnim vulkanima i dubokim kanjonima.",
      en: "The Red Planet, known for enormous volcanoes and deep canyons."
    },

    au: 1.523679,
    periodDays: 686.980,
    eccentricity: 0.09340,

    diameterKm: "6,779 km",

    radiusPx: 6.8,
    visualOrbitPx: 154,

    inclination: 0.0323,
    perihelionAngle: 0.0,

    palette: [
      "#fca5a5",
      "#dc2626",
      "#450a0a"
    ],

    angle: 4.5
  },

  {
    id: "jupiter",

    name: {
      sr: "Jupiter",
      en: "Jupiter"
    },

    typeKey: "gasGiant",

    desc: {
      sr: "Najveća planeta Sunčevog sistema, poznata po Velikoj crvenoj pegi.",
      en: "The largest planet, famous for its Great Red Spot."
    },

    au: 5.2044,
    periodDays: 4332.59,
    eccentricity: 0.04890,

    diameterKm: "139,820 km",

    radiusPx: 18.8,
    visualOrbitPx: 212,

    inclination: 0.0228,
    perihelionAngle: 0.0,

    palette: [
      "#fef3c7",
      "#d97706",
      "#451a03"
    ],

    isJupiter: true,
    angle: 0.9
  },

  {
    id: "saturn",

    name: {
      sr: "Saturn",
      en: "Saturn"
    },

    typeKey: "gasGiant",

    desc: {
      sr: "Gasoviti džin poznat po veličanstvenom sistemu ledenih prstenova.",
      en: "A gas giant famous for its magnificent icy ring system."
    },

    au: 9.5826,
    periodDays: 10759.22,
    eccentricity: 0.05650,

    diameterKm: "116,460 km",

    radiusPx: 15.6,
    visualOrbitPx: 270,

    inclination: 0.0434,
    perihelionAngle: 0.0,

    palette: [
      "#fef9c3",
      "#eab308",
      "#713f12"
    ],

    hasRings: true,
    angle: 2.4
  },

  {
    id: "uranus",

    name: {
      sr: "Uran",
      en: "Uranus"
    },

    typeKey: "iceGiant",

    desc: {
      sr: "Ledeni džin plavičaste boje koji rotira gotovo položen na bok.",
      en: "A blue-green ice giant that rotates almost on its side."
    },

    au: 19.2184,
    periodDays: 30688.5,
    eccentricity: 0.04630,

    diameterKm: "50,724 km",

    radiusPx: 12.2,
    visualOrbitPx: 324,

    inclination: 0.0135,
    perihelionAngle: 0.0,

    palette: [
      "#cffafe",
      "#06b6d4",
      "#164e63"
    ],

    hasTiltRing: true,
    angle: 5.1
  },

  {
    id: "neptune",

    name: {
      sr: "Neptun",
      en: "Neptune"
    },

    typeKey: "iceGiant",

    desc: {
      sr: "Najudaljenija velika planeta Sunčevog sistema, poznata po snažnim vetrovima.",
      en: "The most distant major planet, known for its powerful winds."
    },

    au: 30.110,
    periodDays: 60182,
    eccentricity: 0.00946,

    diameterKm: "49,244 km",

    radiusPx: 12,
    visualOrbitPx: 374,

    inclination: 0.0309,
    perihelionAngle: 0.0,

    palette: [
      "#bfdbfe",
      "#2563eb",
      "#172554"
    ],

    angle: 3.8
  }

];

/* =========================================
   COMET DATA
========================================= */

const COMET = {

  id: "hale-bopp",

  name: {
    sr: "Hale-Bopp",
    en: "Hale-Bopp"
  },

  au: 6.5,

  periodDays: 2900,

  eccentricity: 0.78,

  inclination: 0.12,

  radiusPx: 3.4,

  visualOrbitPx: 245,

  angle: 0.65,

  palette: [
    "#ffffff",
    "#bae6fd",
    "#38bdf8"
  ]

};

/* =========================================
   ASTRONOMICAL CONSTANTS
========================================= */

const ASTRONOMY = Object.freeze({

  AU_KM: 149597870.7,

  EARTH_YEAR_DAYS: 365.256,

  EARTH_DIAMETER_KM: 12742,

  SUN_DIAMETER_KM: 1392700,

  TWO_PI: Math.PI * 2,

  DEG_TO_RAD: Math.PI / 180,

  RAD_TO_DEG: 180 / Math.PI

});

console.log(
  `Solar System v${CONFIG.VERSION} initialized:`,
  PLANETS.length,
  "planets"
);

/* =========================================
   PART 2 — DOM & APPLICATION STATE
========================================= */

const $ = id => document.getElementById(id);

const dom = {
  canvas: $("solarCanvas"),
  controlsWrap: $("controlsWrap"),
  menuToggleBtn: $("menuToggleBtn"),
  quickPlayBtn: $("quickPlayBtn"),
  infoCard: $("infoCard"),

  togglePlayBtn: $("togglePlayBtn"),
  toggleOrbitsBtn: $("toggleOrbitsBtn"),
  toggleTrailsBtn: $("toggleTrailsBtn"),
  toggleLabelsBtn: $("toggleLabelsBtn"),
  toggleBeltBtn: $("toggleBeltBtn"),
  toggleCometBtn: $("toggleCometBtn"),
  toggleFollowBtn: $("toggleFollowBtn"),
  toggleInfoBtn: $("toggleInfoBtn"),

  closeCardBtn: $("closeCardBtn"),
  planetSelect: $("planetSelect"),
  scaleModeSelect: $("scaleMode"),

  speedRange: $("speedRange"),
  speedValue: $("speedValue"),

  langBtn: $("langBtn"),
  zoomInBtn: $("zoomInBtn"),
  zoomOutBtn: $("zoomOutBtn"),
  resetViewBtn: $("resetViewBtn"),

  zoomLabel: $("zoomLabel"),
  elapsedDays: $("elapsedDays"),
  elapsedYears: $("elapsedYears")
};

if (!dom.canvas) {
  throw new Error("Solar canvas element was not found.");
}

const ctx = dom.canvas.getContext("2d", {
  alpha: false
});

if (!ctx) {
  throw new Error("Canvas 2D context is unavailable.");
}

const state = {
  lang: (() => {
  try {
    const savedLang = localStorage.getItem("galisphere_lang");

    return savedLang === "en" ? "en" : "sr";
  } catch (error) {
    console.warn("Language preference unavailable:", error);
    return "sr";
  }
})(),

  isPlaying: true,

  showOrbits: true,
  showTrails: true,
  showLabels: true,
  showBelt: true,
  showComet: true,

  followSelected: false,
  showInfoCard: true,

  scaleMode: "visual",

  speedMultiplier: 2,

  zoom: 1,

  panX: 0,
  panY: 0,

  simDays: 0,

  selectedPlanet: PLANETS[2],
  hoveredPlanet: null,

  lastTimestamp: null,
  lastCardSync: 0,

  animationId: null,
  destroyed: false,

  width: 1,
  height: 1,
  dpr: 1
};

const TAU = Math.PI * 2;

const clamp = (value, min, max) =>
  Math.max(min, Math.min(max, value));

const lerp = (a, b, t) =>
  a + (b - a) * t;

const isMobileViewport = () =>
  window.innerWidth <= CONFIG.MOBILE_BREAKPOINT;

const random = (min, max) =>
  min + Math.random() * (max - min);

const formatNumber = (value, digits = 2) =>
  Number(value).toFixed(digits);

const getText = key =>
  I18N[state.lang][key] ?? key;

function safeText(element, value) {
  if (element) element.textContent = value;
}

function setActive(element, active) {
  element?.classList.toggle("active", active);
}

/* =========================================
   PART 3 — APPLICATION INITIALIZATION
========================================= */

const stars = Array.from(
  { length: CONFIG.STAR_COUNT },
  () => ({
    x: Math.random(),
    y: Math.random(),
    radius: random(0.3, 1.5),
    alpha: random(0.2, 0.9),
    phase: random(0, TAU),
    speed: random(0.0005, 0.002)
  })
);

const asteroids = Array.from(
  { length: CONFIG.ASTEROID_COUNT },
  () => ({
    angle: random(0, TAU),
    au: random(2.1, 3.3),
    radius: random(0.4, 1.4),
    alpha: random(0.15, 0.6),
    speed: random(0.00001, 0.00005)
  })
);

const planetScreenHits = [];

const activePointers = new Map();

let resizeObserver = null;

function setZoom(value) {
  state.zoom = clamp(
    value,
    CONFIG.MIN_ZOOM,
    CONFIG.MAX_ZOOM
  );

  safeText(
    dom.zoomLabel,
    `${Math.round(state.zoom * 100)}%`
  );
}

function resetCamera() {
  state.zoom = 1;
  state.panX = 0;
  state.panY = 0;

  setZoom(1);

  state.followSelected = false;

  updateToggleButtons();
}

function updateToggleButtons() {
  const pairs = [
    [dom.toggleOrbitsBtn, state.showOrbits, "orbitsOn", "orbitsOff"],
    [dom.toggleTrailsBtn, state.showTrails, "trailsOn", "trailsOff"],
    [dom.toggleLabelsBtn, state.showLabels, "labelsOn", "labelsOff"],
    [dom.toggleBeltBtn, state.showBelt, "beltOn", "beltOff"],
    [dom.toggleCometBtn, state.showComet, "cometOn", "cometOff"],
    [dom.toggleFollowBtn, state.followSelected, "followOn", "followOff"],
    [dom.toggleInfoBtn, state.showInfoCard, "infoOn", "infoOff"]
  ];

  for (const [element, enabled, on, off] of pairs) {
    if (!element) continue;

    element.textContent = getText(enabled ? on : off);
    setActive(element, enabled);
  }
}

function setPlayState(playing) {
  state.isPlaying = playing;

  const label = getText(
    playing ? "pause" : "resume"
  );

  safeText(dom.togglePlayBtn, label);
  safeText(dom.quickPlayBtn, label);

  setActive(dom.quickPlayBtn, playing);
}

function setInfoCardVisible(visible) {
  state.showInfoCard = visible;

  dom.infoCard?.classList.toggle(
    "hidden",
    !visible
  );

  updateToggleButtons();
}

function setFollowState(enabled) {
  state.followSelected = enabled;

  if (enabled) {
    state.panX = 0;
    state.panY = 0;
  }

  updateToggleButtons();
}

function populatePlanetSelect() {
  if (!dom.planetSelect) return;

  const fragment = document.createDocumentFragment();

  PLANETS.forEach((planet, index) => {
    const option = document.createElement("option");

    option.value = String(index);
    option.textContent = planet.name[state.lang];

    fragment.appendChild(option);
  });

  dom.planetSelect.replaceChildren(fragment);

  dom.planetSelect.value = String(
    PLANETS.indexOf(state.selectedPlanet)
  );
}/* =========================================
   PART 4 — KEPLER ORBITAL ENGINE
========================================= */

// Solves:
// M = E - e * sin(E)
//
// M = Mean anomaly
// E = Eccentric anomaly
// e = Orbital eccentricity

function solveKepler(meanAnomaly, eccentricity) {
  const e = eccentricity;

  let M = ((meanAnomaly % TAU) + TAU) % TAU;

  let E = e < 0.8
    ? M
    : Math.PI;

  for (let i = 0; i < 12; i++) {
    const f =
      E - e * Math.sin(E) - M;

    const derivative =
      1 - e * Math.cos(E);

    const correction =
      f / derivative;

    E -= correction;

    if (Math.abs(correction) < 1e-10) {
      break;
    }
  }

  return E;
}

function getOrbitData(body) {
  const a = body.au;
  const e = body.eccentricity;

  const E = solveKepler(body.angle, e);

  const x = a * (
    Math.cos(E) - e
  );

  const y = a * Math.sqrt(
    1 - e * e
  ) * Math.sin(E);

  const rotation = body.perihelionAngle || 0;

  const cosR = Math.cos(rotation);
  const sinR = Math.sin(rotation);

  const rotatedX =
    x * cosR - y * sinR;

  const rotatedY =
    x * sinR + y * cosR;

  const distance = a * (
    1 - e * Math.cos(E)
  );

  return {
    x: rotatedX,
    y: rotatedY,

    distance,

    eccentricAnomaly: E,

    trueAnomaly: Math.atan2(y, x)
  };
}

function advanceSimulation(deltaSeconds) {
  if (!state.isPlaying) return;

  const deltaDays =
    deltaSeconds *
    CONFIG.DAYS_PER_SECOND *
    state.speedMultiplier;

  state.simDays += deltaDays;

  for (const planet of PLANETS) {
    planet.angle +=
      TAU * deltaDays / planet.periodDays;

    planet.angle %= TAU;
  }

  COMET.angle +=
    TAU * deltaDays / COMET.periodDays;

  COMET.angle %= TAU;

  for (const asteroid of asteroids) {
    asteroid.angle +=
      asteroid.speed * deltaSeconds *
      state.speedMultiplier;
  }
}

/* =========================================
   PART 5 — SCALE & CAMERA
========================================= */

function getMaxOrbitRadius() {
  const bias = isMobileViewport()
    ? CONFIG.CAMERA.MOBILE_ORBIT_RATIO
    : CONFIG.CAMERA.DESKTOP_ORBIT_RATIO;

  return Math.min(
    state.width,
    state.height
  ) * bias * state.zoom;
}

function getOrbitSemiMajorPx(body) {
  const maxRadius = getMaxOrbitRadius();

  if (state.scaleMode === "au") {
    return Math.max(
      2,
      body.au * maxRadius / 30.5
    );
  }

  const factor = Math.min(
    1.15,
    maxRadius / (378 * state.zoom)
  ) * state.zoom;

  return body.visualOrbitPx * factor;
}


function getBodyScreenPosition(
  body,
  sunX,
  sunY,
  angle = body.angle
) {
  const orbit = getOrbitData(body, angle);

  const scale =
    getOrbitSemiMajorPx(body) / body.au;

  const x = sunX + orbit.x * scale;

  const y = sunY +
    orbit.y * scale *
    Math.cos(body.inclination || 0);

  return {
    x,
    y,
    distance: orbit.distance
  };
}


function getCameraOrigin() {
  const width = state.width;
  const height = state.height;

  const offsetY =
    isMobileViewport() && state.showInfoCard
      ? -height * CONFIG.CAMERA.MOBILE_OFFSET
      : 0;

  let sunX =
    width / 2 + state.panX;

  let sunY =
    height / 2 + offsetY + state.panY;

  if (
    state.followSelected &&
    state.selectedPlanet
  ) {
    const position = getBodyScreenPosition(
      state.selectedPlanet,
      0,
      0
    );

    sunX -= position.x;
    sunY -= position.y;
  }

  return { sunX, sunY };
}

function resizeCanvas() {
  if (state.destroyed) return;

  const rect = dom.canvas.getBoundingClientRect();

  const dpr = Math.min(
    window.devicePixelRatio || 1,
    CONFIG.MAX_DPR
  );

  state.width = Math.max(1, rect.width);
  state.height = Math.max(1, rect.height);
  state.dpr = dpr;

  const pixelWidth = Math.round(
    state.width * dpr
  );

  const pixelHeight = Math.round(
    state.height * dpr
  );

  if (
    dom.canvas.width !== pixelWidth ||
    dom.canvas.height !== pixelHeight
  ) {
    dom.canvas.width = pixelWidth;
    dom.canvas.height = pixelHeight;
  }

  ctx.setTransform(
    dpr, 0,
    0, dpr,
    0, 0
  );
}/* =========================================
   PART 6 — BACKGROUND & SUN
========================================= */

function drawBackground() {
  ctx.fillStyle = CONFIG.COLORS.background;

  ctx.fillRect(
    0,
    0,
    state.width,
    state.height
  );
}

function drawStars(timestamp) {
  for (const star of stars) {
    const twinkle =
      0.7 +
      0.3 * Math.sin(
        timestamp * star.speed +
        star.phase
      );

    ctx.globalAlpha =
      star.alpha * twinkle;

    ctx.fillStyle = CONFIG.COLORS.stars;

    ctx.beginPath();

    ctx.arc(
      star.x * state.width,
      star.y * state.height,
      star.radius,
      0,
      TAU
    );

    ctx.fill();
  }

  ctx.globalAlpha = 1;
}

function drawSun(x, y, timestamp) {
  const radius =
    (state.scaleMode === "au" ? 8 : 20) *
    state.zoom;

  const pulse =
    1 + 0.025 * Math.sin(timestamp * 0.004);

  const r = radius * pulse;

  ctx.save();

  const glow = ctx.createRadialGradient(
    x, y, r * 0.2,
    x, y, r * 5
  );

  glow.addColorStop(
    0,
    "rgba(254,249,195,0.95)"
  );

  glow.addColorStop(
    0.25,
    "rgba(250,204,21,0.55)"
  );

  glow.addColorStop(
    0.6,
    "rgba(249,115,22,0.15)"
  );

  glow.addColorStop(
    1,
    "rgba(234,88,12,0)"
  );

  ctx.fillStyle = glow;

  ctx.beginPath();
  ctx.arc(x, y, r * 5, 0, TAU);
  ctx.fill();

  const surface = ctx.createRadialGradient(
    x - r * 0.3,
    y - r * 0.3,
    r * 0.1,
    x,
    y,
    r
  );

  surface.addColorStop(0, "#ffffff");
  surface.addColorStop(0.45, "#facc15");
  surface.addColorStop(1, "#ea580c");

  ctx.fillStyle = surface;

  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();

  ctx.restore();
}

/* =========================================
   ORBIT DRAWING
========================================= */

function drawOrbit(planet, sunX, sunY) {
  if (!state.showOrbits) return;

  const a = getOrbitSemiMajorPx(planet);

  const e = planet.eccentricity;

  const b = a * Math.sqrt(1 - e * e);

  const focalOffset = a * e;

  const rotation = planet.perihelionAngle || 0;

  ctx.save();

  ctx.translate(
    sunX - focalOffset * Math.cos(rotation),
    sunY - focalOffset * Math.sin(rotation)
  );

  ctx.rotate(rotation);

  ctx.strokeStyle =
    planet === state.selectedPlanet
      ? CONFIG.COLORS.selectedOrbit
      : CONFIG.COLORS.orbit;

  ctx.lineWidth =
    planet === state.selectedPlanet ? 1.5 : 1;

  ctx.beginPath();

  ctx.ellipse(
    0, 0,
    a, b,
    0,
    0,
    TAU
  );

  ctx.stroke();

  ctx.restore();
}

/* =========================================
   MOTION TRAILS
========================================= */


function drawTrail(planet, sunX, sunY) {
  if (!state.showTrails) return;

  const segments = 28;
  const span = 0.55;

  ctx.save();

  ctx.lineCap = "round";

  let previousPoint = null;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;

    const angle =
      planet.angle - span * (1 - t);

    const pos = getBodyScreenPosition(
      planet,
      sunX,
      sunY,
      angle
    );

    if (previousPoint) {
      ctx.globalAlpha = t * 0.35;

      ctx.strokeStyle = planet.palette[1];

      ctx.lineWidth = Math.max(
        1,
        t * 2.5 * Math.sqrt(state.zoom)
      );

      ctx.beginPath();

      ctx.moveTo(previousPoint.x, previousPoint.y);
      ctx.lineTo(pos.x, pos.y);

      ctx.stroke();
    }

    previousPoint = pos;
  }

  ctx.restore();
}

/* =========================================
   PART 7 — PLANET RENDERING
========================================= */

function drawSaturnRings(x, y, radius, half) {
  ctx.save();

  ctx.translate(x, y);
  ctx.rotate(-0.34);

  const start = half === "back" ? Math.PI : 0;
  const end = half === "back" ? TAU : Math.PI;

  ctx.strokeStyle = "rgba(254,240,138,0.35)";
  ctx.lineWidth = Math.max(1.5, radius * 0.24);

  ctx.beginPath();

  ctx.ellipse(
    0, 0,
    radius * 2.3,
    radius * 0.7,
    0,
    start,
    end
  );

  ctx.stroke();

  ctx.strokeStyle = "rgba(253,224,71,0.7)";
  ctx.lineWidth = Math.max(1, radius * 0.14);

  ctx.beginPath();

  ctx.ellipse(
    0, 0,
    radius * 1.85,
    radius * 0.56,
    0,
    start,
    end
  );

  ctx.stroke();

  ctx.restore();
}

function drawPlanetSphere(
  x,
  y,
  radius,
  planet,
  sunX,
  sunY
) {
  ctx.save();

  if (planet.hasRings) {
    drawSaturnRings(
      x, y, radius, "back"
    );
  }

  const lightAngle = Math.atan2(
    sunY - y,
    sunX - x
  );

  const lightX =
    x + Math.cos(lightAngle) * radius * 0.35;

  const lightY =
    y + Math.sin(lightAngle) * radius * 0.35;

  const gradient = ctx.createRadialGradient(
    lightX,
    lightY,
    radius * 0.08,
    x,
    y,
    radius * 1.15
  );

  gradient.addColorStop(0, planet.palette[0]);
  gradient.addColorStop(0.62, planet.palette[1]);
  gradient.addColorStop(1, planet.palette[2]);

  ctx.beginPath();

  ctx.arc(
    x,
    y,
    radius,
    0,
    TAU
  );

  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.save();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, TAU);
  ctx.clip();

  // Earth continents

  if (planet.isEarth && radius >= 5) {
    ctx.fillStyle = "rgba(34,197,94,0.65)";

    ctx.beginPath();

    ctx.ellipse(
      x - radius * 0.25,
      y - radius * 0.2,
      radius * 0.48,
      radius * 0.32,
      0.4,
      0,
      TAU
    );

    ctx.ellipse(
      x + radius * 0.35,
      y + radius * 0.25,
      radius * 0.35,
      radius * 0.42,
      -0.3,
      0,
      TAU
    );

    ctx.fill();
  }

  // Jupiter cloud bands

  if (planet.isJupiter && radius >= 6) {
    ctx.fillStyle = "rgba(120,53,15,0.3)";

    for (
      let offset = -radius * 0.7;
      offset <= radius * 0.7;
      offset += radius * 0.34
    ) {
      ctx.fillRect(
        x - radius,
        y + offset,
        radius * 2,
        radius * 0.15
      );
    }

    ctx.fillStyle = "rgba(185,28,28,0.7)";

    ctx.beginPath();

    ctx.ellipse(
      x + radius * 0.22,
      y + radius * 0.24,
      radius * 0.24,
      radius * 0.14,
      0.1,
      0,
      TAU
    );

    ctx.fill();
  }

  ctx.restore();

  // Saturn foreground rings

  if (planet.hasRings) {
    drawSaturnRings(
      x, y, radius, "front"
    );
  }

  // Uranus ring

  if (planet.hasTiltRing) {
    ctx.save();

    ctx.translate(x, y);
    ctx.rotate(1.25);

    ctx.strokeStyle = "rgba(165,243,252,0.55)";
    ctx.lineWidth = 1.4;

    ctx.beginPath();

    ctx.ellipse(
      0, 0,
      radius * 1.7,
      radius * 0.46,
      0,
      0,
      TAU
    );

    ctx.stroke();

    ctx.restore();
  }

  // Selection outline

  if (
    planet === state.selectedPlanet ||
    planet === state.hoveredPlanet
  ) {
    ctx.strokeStyle =
      planet === state.selectedPlanet
        ? "rgba(255,255,255,0.95)"
        : "rgba(125,211,252,0.75)";

    ctx.lineWidth =
      planet === state.selectedPlanet ? 2 : 1.3;

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      radius + 4,
      0,
      TAU
    );

    ctx.stroke();
  }

  ctx.restore();
}

/* =========================================
   PLANET LABELS
========================================= */

function drawPlanetLabel(
  planet,
  x,
  y,
  radius
) {
  if (!state.showLabels) return;

  ctx.save();

  ctx.font =
    planet === state.selectedPlanet
      ? "600 12px system-ui"
      : "11px system-ui";

  ctx.textBaseline = "middle";

  ctx.fillStyle =
    planet === state.selectedPlanet
      ? "#ffffff"
      : "#cbd5e1";

  ctx.shadowColor = "#020617";
  ctx.shadowBlur = 4;

  ctx.fillText(
    planet.name[state.lang],
    x + radius + 5,
    y
  );

  ctx.restore();
}

/* =========================================
   ASTEROID BELT
========================================= */

function drawAsteroidBelt(sunX, sunY) {
  if (!state.showBelt) return;

  ctx.save();

  for (const asteroid of asteroids) {
    let radius;

    if (state.scaleMode === "au") {
      radius =
        asteroid.au *
        getMaxOrbitRadius() / 30.5;
    } else {
      const factor =
        Math.min(
          1.15,
          getMaxOrbitRadius() /
          (378 * state.zoom)
        ) * state.zoom;

      radius =
        (154 + (asteroid.au - 2.2) * 44) *
        factor;
    }

    const x =
      sunX + Math.cos(asteroid.angle) * radius;

    const y =
      sunY + Math.sin(asteroid.angle) * radius * 0.98;

    ctx.globalAlpha = asteroid.alpha;

    ctx.fillStyle = "#94a3b8";

    ctx.beginPath();

    ctx.arc(
      x,
      y,
      Math.max(
        0.5,
        asteroid.radius * Math.sqrt(state.zoom)
      ),
      0,
      TAU
    );

    ctx.fill();
  }

  ctx.restore();
}

/* =========================================
   COMET
========================================= */

function drawComet(sunX, sunY) {
  if (!state.showComet) return;

  const pos = getBodyScreenPosition(
    COMET,
    sunX,
    sunY
  );

  if (state.showOrbits) {
    drawOrbit(COMET, sunX, sunY);
  }

  const direction = Math.atan2(
    pos.y - sunY,
    pos.x - sunX
  );

  const proximity = clamp(
    2.5 / Math.max(0.4, pos.distance),
    0.25,
    1.4
  );

  const tailLength =
    40 * state.zoom * proximity;

  const tailX =
    pos.x + Math.cos(direction) * tailLength;

  const tailY =
    pos.y + Math.sin(direction) * tailLength;

  ctx.save();

  const tailGradient = ctx.createLinearGradient(
    pos.x,
    pos.y,
    tailX,
    tailY
  );

  tailGradient.addColorStop(
    0,
    "rgba(224,242,254,0.8)"
  );

  tailGradient.addColorStop(
    1,
    "rgba(56,189,248,0)"
  );

  ctx.strokeStyle = tailGradient;
  ctx.lineWidth = Math.max(2, 4 * Math.sqrt(state.zoom));
  ctx.lineCap = "round";

  ctx.beginPath();
  ctx.moveTo(pos.x, pos.y);
  ctx.lineTo(tailX, tailY);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";

  ctx.beginPath();

  ctx.arc(
    pos.x,
    pos.y,
    Math.max(2, COMET.radiusPx * Math.sqrt(state.zoom)),
    0,
    TAU
  );

  ctx.fill();

  if (state.showLabels) {
    ctx.fillStyle = "#bae6fd";
    ctx.font = "11px system-ui";

    ctx.fillText(
      getText("cometName"),
      pos.x + 8,
      pos.y - 7
    );
  }

  ctx.restore();
}/* =========================================
   PART 8 — PLANET INFORMATION
========================================= */

function updateInfoCard(planet, openIfClosed = false) {
  if (!planet) return;

  state.selectedPlanet = planet;

  const index = PLANETS.indexOf(planet);

  if (index >= 0 && dom.planetSelect) {
    dom.planetSelect.value = String(index);
  }

  if (openIfClosed && !state.showInfoCard) {
    setInfoCardVisible(true);
  }

  const type = getText(planet.typeKey);

  const dot = $("planetDot");

  if (dot) {
    dot.style.background = planet.palette[1];

    dot.style.boxShadow =
      `0 0 12px ${planet.palette[1]}`;
  }

  safeText($("planetName"), planet.name[state.lang]);
  safeText($("planetType"), type);
  safeText($("planetDesc"), planet.desc[state.lang]);

  safeText(
    $("planetAu"),
    `${formatNumber(planet.au, 3)} ${getText("auUnit")}`
  );

  const orbit = getOrbitData(planet);

  safeText(
    $("planetDist"),
    `${formatNumber(orbit.distance, 3)} ${getText("auUnit")}`
  );

  safeText(
    $("planetDiameter"),
    planet.diameterKm
  );

  const years =
    planet.periodDays / ASTRONOMY.EARTH_YEAR_DAYS;

  const period =
    planet.periodDays > 1000
      ? `${formatNumber(planet.periodDays, 1)} ${getText("daysShort")} (${formatNumber(years, 2)} ${getText("yearsShort")})`
      : `${formatNumber(planet.periodDays, 2)} ${getText("daysWord")}`;

  safeText(
    $("planetPeriod"),
    period
  );

  safeText(
    $("planetEcc"),
    formatNumber(planet.eccentricity, 4)
  );
}

function updateInfoCardDistance() {
  if (!state.showInfoCard) return;

  const planet = state.selectedPlanet;

  if (!planet) return;

  const distance = getOrbitData(planet).distance;

  safeText(
    $("planetDist"),
    `${formatNumber(distance, 3)} ${getText("auUnit")}`
  );
}

/* =========================================
   PART 9 — LANGUAGE SYSTEM
========================================= */

/* =========================================
   PART 9 — LANGUAGE SYSTEM
========================================= */

const LANGUAGE_STORAGE_KEY = "galisphere_lang";

function saveLanguagePreference() {
  try {
    localStorage.setItem(
      LANGUAGE_STORAGE_KEY,
      state.lang
    );
  } catch (error) {
    console.warn(
      "Could not save language preference:",
      error
    );
  }
}

function applyLanguage() {
  const t = I18N[state.lang] || I18N.sr;

  document.documentElement.lang = state.lang;

  document.title = t.docTitle;

  const translations = {
    uiTitle: "title",
    uiSubtitle: "subtitle",
    uiFocusSelectLabel: "focusSelectLabel",
    uiScaleLabel: "scaleLabel",
    optVisual: "optVisual",
    optAu: "optAu",
    uiSpeedLabel: "speedLabel",
    uiClockPrefix: "clockPrefix",
    uiDaysUnit: "daysUnit",
    uiYearsUnit: "yearsUnit",
    uiLabelAu: "labelAu",
    uiLabelDist: "labelDist",
    uiLabelDiameter: "labelDiameter",
    uiLabelPeriod: "labelPeriod",
    uiLabelEcc: "labelEcc",
    lgSun: "lgSun",
    lgPlanets: "lgPlanets",
    lgBelt: "lgBelt",
    lgComet: "lgComet"
  };

  for (const [id, key] of Object.entries(translations)) {
    safeText($(id), t[key]);
  }

  const menuOpen =
    dom.controlsWrap?.classList.contains("open");

  safeText(
    dom.menuToggleBtn,
    menuOpen ? t.menuClose : t.menuOpen
  );

  safeText(dom.langBtn, t.langToggle);

  if (dom.langBtn) {
    dom.langBtn.setAttribute(
      "aria-label",
      state.lang === "sr"
        ? "Switch language to English"
        : "Promeni jezik na srpski"
    );

    dom.langBtn.setAttribute(
      "title",
      state.lang === "sr"
        ? "English"
        : "Srpski"
    );
  }

  if (dom.canvas) {
    dom.canvas.setAttribute(
      "aria-label",
      state.lang === "sr"
        ? "Interaktivna simulacija Sunčevog sistema"
        : "Interactive Solar System simulation"
    );
  }

  setPlayState(state.isPlaying);

  populatePlanetSelect();

  updateToggleButtons();

  updateInfoCard(state.selectedPlanet);

  updateSpeedDisplay();
}

function changeLanguage() {
  state.lang = state.lang === "sr" ? "en" : "sr";

  saveLanguagePreference();

  applyLanguage();
}


/* =========================================
   PART 10 — MAIN RENDER ENGINE
========================================= */

function renderPlanets(sunX, sunY) {
  planetScreenHits.length = 0;

  // Draw orbits first

  for (const planet of PLANETS) {
    drawOrbit(planet, sunX, sunY);
  }

  // Draw motion trails

  for (const planet of PLANETS) {
    drawTrail(planet, sunX, sunY);
  }

  // Draw planets

  for (const planet of PLANETS) {
    const pos = getBodyScreenPosition(
      planet,
      sunX,
      sunY
    );

    const radius = Math.max(
      state.scaleMode === "au" ? 3.2 : 4.2,
      planet.radiusPx *
      (state.scaleMode === "au" ? 0.65 : 1) *
      Math.sqrt(state.zoom)
    );

    drawPlanetSphere(
      pos.x,
      pos.y,
      radius,
      planet,
      sunX,
      sunY
    );

    drawPlanetLabel(
      planet,
      pos.x,
      pos.y,
      radius
    );

    planetScreenHits.push({
      planet,
      x: pos.x,
      y: pos.y,
      r: radius
    });
  }
}

function updateClock() {
  safeText(
    dom.elapsedDays,
    state.simDays.toFixed(1)
  );

  safeText(
    dom.elapsedYears,
    (
      state.simDays /
      ASTRONOMY.EARTH_YEAR_DAYS
    ).toFixed(2)
  );
}

function render(timestamp) {
  if (state.destroyed) return;

  if (state.lastTimestamp === null) {
    state.lastTimestamp = timestamp;
  }

  const deltaSeconds = clamp(
    (timestamp - state.lastTimestamp) / 1000,
    0,
    CONFIG.MAX_DELTA_TIME
  );

  state.lastTimestamp = timestamp;

  advanceSimulation(deltaSeconds);

  const { sunX, sunY } = getCameraOrigin();

  drawBackground();

  drawStars(timestamp);

  drawAsteroidBelt(sunX, sunY);

  drawSun(sunX, sunY, timestamp);

  drawComet(sunX, sunY);

  renderPlanets(sunX, sunY);

  updateClock();

  if (
    timestamp - state.lastCardSync > 150
  ) {
    state.lastCardSync = timestamp;
    updateInfoCardDistance();
  }

  state.animationId =
    requestAnimationFrame(render);
}

function startAnimation() {
  if (
    state.animationId !== null ||
    state.destroyed
  ) return;

  state.lastTimestamp = null;

  state.animationId =
    requestAnimationFrame(render);
}

function stopAnimation() {
  if (state.animationId !== null) {
    cancelAnimationFrame(state.animationId);

    state.animationId = null;
  }
}/* =========================================
   PART 11 — POINTER INTERACTION
========================================= */

const gesture = {
  mode: "idle",

  startX: 0,
  startY: 0,

  lastX: 0,
  lastY: 0,

  startPanX: 0,
  startPanY: 0,

  startDistance: 0,
  startZoom: 1,

  moved: false
};

function pointerDistance(a, b) {
  return Math.hypot(
    b.x - a.x,
    b.y - a.y
  );
}

function getPointerCenter() {
  const points = [...activePointers.values()];

  return {
    x: points.reduce((sum, p) => sum + p.x, 0) / points.length,
    y: points.reduce((sum, p) => sum + p.y, 0) / points.length
  };
}

function getCanvasPoint(event) {
  const rect = dom.canvas.getBoundingClientRect();

  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function hitTestPlanet(x, y) {
  for (
    let i = planetScreenHits.length - 1;
    i >= 0;
    i--
  ) {
    const hit = planetScreenHits[i];

    const hitRadius = Math.max(
      hit.r + 10,
      18
    );

    const dx = x - hit.x;
    const dy = y - hit.y;

    if (
      dx * dx + dy * dy <=
      hitRadius * hitRadius
    ) {
      return hit.planet;
    }
  }

  return null;
}

function startPointer(event) {
  if (state.destroyed) return;

  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  const point = getCanvasPoint(event);

  activePointers.set(event.pointerId, point);

  try {
    dom.canvas.setPointerCapture(event.pointerId);
  } catch {
    // Capture can fail if the pointer has already ended.
  }

  if (activePointers.size === 1) {
    gesture.mode = "pan";

    gesture.startX = point.x;
    gesture.startY = point.y;

    gesture.lastX = point.x;
    gesture.lastY = point.y;

    gesture.startPanX = state.panX;
    gesture.startPanY = state.panY;

    gesture.moved = false;
  }

  if (activePointers.size === 2) {
    const points = [...activePointers.values()];

    gesture.mode = "pinch";

    gesture.startDistance =
      pointerDistance(points[0], points[1]);

    gesture.startZoom = state.zoom;

    gesture.moved = true;
  }
}

function movePointer(event) {
  const point = getCanvasPoint(event);

  if (!activePointers.has(event.pointerId)) {
    if (event.pointerType === "mouse") {
      const hit = hitTestPlanet(point.x, point.y);

      state.hoveredPlanet = hit;

      dom.canvas.style.cursor =
        hit ? "pointer" : "grab";
    }

    return;
  }

  activePointers.set(event.pointerId, point);

  if (activePointers.size >= 2) {
    const points = [...activePointers.values()];

    const distance = pointerDistance(
      points[0],
      points[1]
    );

    if (gesture.startDistance > 0) {
      const scale =
        distance / gesture.startDistance;

      setZoom(
        gesture.startZoom * scale
      );
    }

    gesture.mode = "pinch";

    return;
  }

  if (gesture.mode !== "pan") return;

  const dx = point.x - gesture.startX;
  const dy = point.y - gesture.startY;

  if (Math.hypot(dx, dy) > 5) {
    gesture.moved = true;

    if (state.followSelected) {
      setFollowState(false);
    }

    state.panX = gesture.startPanX + dx;
    state.panY = gesture.startPanY + dy;
  }
}

function endPointer(event) {
  const point = activePointers.get(event.pointerId);

  if (!point) return;

  const wasClick =
    activePointers.size === 1 &&
    gesture.mode === "pan" &&
    !gesture.moved;

  activePointers.delete(event.pointerId);

  if (
    dom.canvas.hasPointerCapture?.(event.pointerId)
  ) {
    try {
      dom.canvas.releasePointerCapture(event.pointerId);
    } catch {
      // Pointer capture may already be released.
    }
  }

  if (wasClick) {
    const hit = hitTestPlanet(point.x, point.y);

    if (hit) {
      updateInfoCard(hit, true);
    }
  }

  if (activePointers.size === 0) {
    gesture.mode = "idle";
    gesture.startDistance = 0;
    return;
  }

  if (activePointers.size === 1) {
    const remaining = getPointerCenter();

    gesture.mode = "pan";

    gesture.startX = remaining.x;
    gesture.startY = remaining.y;

    gesture.startPanX = state.panX;
    gesture.startPanY = state.panY;

    gesture.moved = true;
  }
}

function cancelPointer(event) {
  activePointers.delete(event.pointerId);

  if (activePointers.size === 0) {
    gesture.mode = "idle";
    gesture.moved = false;
    gesture.startDistance = 0;
  }
}

function handleWheel(event) {
  event.preventDefault();

  const factor = Math.exp(
    -event.deltaY * 0.001
  );

  setZoom(state.zoom * factor);
}

function bindPointerEvents() {
  dom.canvas.style.touchAction = "none";

  dom.canvas.addEventListener(
    "pointerdown",
    startPointer
  );

  dom.canvas.addEventListener(
    "pointermove",
    movePointer
  );

  dom.canvas.addEventListener(
    "pointerup",
    endPointer
  );

  dom.canvas.addEventListener(
    "pointercancel",
    cancelPointer
  );

  dom.canvas.addEventListener(
    "lostpointercapture",
    cancelPointer
  );

  dom.canvas.addEventListener(
    "wheel",
    handleWheel,
    { passive: false }
  );
}/* =========================================
   PART 12 — UI CONTROLS
========================================= */

function bindControls() {

  // Menu

  dom.menuToggleBtn?.addEventListener(
    "click",
    () => {
      const open =
        dom.controlsWrap.classList.toggle("open");

      dom.menuToggleBtn.setAttribute(
        "aria-expanded",
        String(open)
      );

      dom.menuToggleBtn.textContent =
        getText(open ? "menuClose" : "menuOpen");
    }
  );

  // Play / Pause

  const togglePlay = () => {
    setPlayState(!state.isPlaying);
  };

  dom.togglePlayBtn?.addEventListener(
    "click",
    togglePlay
  );

  dom.quickPlayBtn?.addEventListener(
    "click",
    togglePlay
  );

  // Speed

  dom.speedRange?.addEventListener(
    "input",
    event => {
      const value = Number(event.target.value);

      if (!Number.isFinite(value)) return;

      state.speedMultiplier = clamp(
      value,
      CONFIG.SPEED.MIN,
      CONFIG.SPEED.MAX
    );

      safeText(
        dom.speedValue,
        `${state.speedMultiplier.toFixed(1)}x`
      );
    }
  );

  // Scale

  dom.scaleModeSelect?.addEventListener(
    "change",
    event => {
      const mode = event.target.value;

      if (mode === "visual" || mode === "au") {
        state.scaleMode = mode;
      }
    }
  );

  // Orbits

  dom.toggleOrbitsBtn?.addEventListener(
    "click",
    () => {
      state.showOrbits = !state.showOrbits;
      updateToggleButtons();
    }
  );

  // Trails

  dom.toggleTrailsBtn?.addEventListener(
    "click",
    () => {
      state.showTrails = !state.showTrails;
      updateToggleButtons();
    }
  );

  // Labels

  dom.toggleLabelsBtn?.addEventListener(
    "click",
    () => {
      state.showLabels = !state.showLabels;
      updateToggleButtons();
    }
  );

  // Asteroid belt

  dom.toggleBeltBtn?.addEventListener(
    "click",
    () => {
      state.showBelt = !state.showBelt;
      updateToggleButtons();
    }
  );

  // Comet

  dom.toggleCometBtn?.addEventListener(
    "click",
    () => {
      state.showComet = !state.showComet;
      updateToggleButtons();
    }
  );

  // Follow selected planet

  dom.toggleFollowBtn?.addEventListener(
    "click",
    () => {
      setFollowState(!state.followSelected);
    }
  );

  // Information card

  dom.toggleInfoBtn?.addEventListener(
    "click",
    () => {
      setInfoCardVisible(!state.showInfoCard);
    }
  );

  dom.closeCardBtn?.addEventListener(
    "click",
    () => {
      setInfoCardVisible(false);
    }
  );

  // Planet selection

  dom.planetSelect?.addEventListener(
    "change",
    event => {
      const index = Number.parseInt(
        event.target.value,
        10
      );

      if (
        Number.isInteger(index) &&
        PLANETS[index]
      ) {
        state.panX = 0;
        state.panY = 0;

        updateInfoCard(PLANETS[index], true);
      }
    }
  );

  // Language

  dom.langBtn?.addEventListener(
    "click",
    changeLanguage
  );

  // Zoom buttons

  dom.zoomInBtn?.addEventListener(
    "click",
    () => setZoom(state.zoom * 1.2)
  );

  dom.zoomOutBtn?.addEventListener(
    "click",
    () => setZoom(state.zoom / 1.2)
  );

  // Reset camera

  dom.resetViewBtn?.addEventListener(
    "click",
    resetCamera
  );

  // Keyboard shortcuts

  window.addEventListener(
    "keydown",
    handleKeyboard
  );
}

function handleKeyboard(event) {
  const target = event.target;

  if (
    target instanceof HTMLElement &&
    (
      target.isContentEditable ||
      ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(
        target.tagName
      )
    )
  ) {
    return;
  }

  switch (event.code) {
    case "Space":
      event.preventDefault();
      setPlayState(!state.isPlaying);
      break;

    case "Equal":
    case "NumpadAdd":
      event.preventDefault();
      setZoom(state.zoom * 1.2);
      break;

    case "Minus":
    case "NumpadSubtract":
      event.preventDefault();
      setZoom(state.zoom / 1.2);
      break;

    case "KeyR":
      resetCamera();
      break;

    case "ArrowRight":
      event.preventDefault();

      state.speedMultiplier = Math.min(
        CONFIG.SPEED.MAX,
        state.speedMultiplier + 0.5
      );

      updateSpeedDisplay();
      break;

    case "ArrowLeft":
      event.preventDefault();

      state.speedMultiplier = Math.max(
        CONFIG.SPEED.MIN,
        state.speedMultiplier - 0.5
      );

      updateSpeedDisplay();
      break;

    case "KeyO":
      state.showOrbits = !state.showOrbits;
      updateToggleButtons();
      break;

    case "KeyL":
      state.showLabels = !state.showLabels;
      updateToggleButtons();
      break;

    case "KeyT":
      state.showTrails = !state.showTrails;
      updateToggleButtons();
      break;

    case "Escape":
      if (dom.controlsWrap?.classList.contains("open")) {
        dom.controlsWrap.classList.remove("open");

        safeText(
          dom.menuToggleBtn,
          getText("menuOpen")
        );
      }
      break;
  }
}

function updateSpeedDisplay() {
  state.speedMultiplier = clamp(
    state.speedMultiplier,
    CONFIG.SPEED.MIN,
    CONFIG.SPEED.MAX
  );

  safeText(
    dom.speedValue,
    `${state.speedMultiplier.toFixed(1)}x`
  );

  if (dom.speedRange) {
    dom.speedRange.value = String(
      state.speedMultiplier
    );
  }
}

/* =========================================
   PART 13 — ACCESSIBILITY
========================================= */

function initializeAccessibility() {
  dom.canvas.setAttribute(
    "role",
    "img"
  );

  dom.canvas.setAttribute(
    "aria-label",
    state.lang === "sr"
      ? "Interaktivna simulacija Sunčevog sistema"
      : "Interactive Solar System simulation"
  );

  dom.canvas.setAttribute(
    "tabindex",
    "0"
  );

  const buttons = [
    dom.togglePlayBtn,
    dom.quickPlayBtn,
    dom.toggleOrbitsBtn,
    dom.toggleTrailsBtn,
    dom.toggleLabelsBtn,
    dom.toggleBeltBtn,
    dom.toggleCometBtn,
    dom.toggleFollowBtn,
    dom.toggleInfoBtn,
    dom.zoomInBtn,
    dom.zoomOutBtn,
    dom.resetViewBtn
  ];

  for (const button of buttons) {
    if (!button) continue;

    if (!button.hasAttribute("type")) {
      button.setAttribute("type", "button");
    }
  }

  dom.canvas.addEventListener(
    "keydown",
    event => {
      if (event.key === "Enter") {
        const hit = hitTestPlanet(
          state.width / 2,
          state.height / 2
        );

        if (hit) updateInfoCard(hit, true);
      }
    }
  );
}

/* =========================================
   PART 14 — RESIZE MANAGEMENT
========================================= */

function initializeResizeObserver() {
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(() => {
      resizeCanvas();
    });

    resizeObserver.observe(
      dom.canvas.parentElement || dom.canvas
    );
  } else {
    window.addEventListener(
      "resize",
      resizeCanvas
    );
  }

  window.addEventListener(
    "orientationchange",
    resizeCanvas
  );
}

/* =========================================
   PART 15 — VISIBILITY MANAGEMENT
========================================= */

function handleVisibilityChange() {
  if (document.hidden) {
    stopAnimation();
    return;
  }

  state.lastTimestamp = null;

  startAnimation();
}

document.addEventListener(
  "visibilitychange",
  handleVisibilityChange
);

/* =========================================
   PART 16 — ERROR HANDLING
========================================= */

function validateConfiguration() {
  if (PLANETS.length !== 8) {
    throw new Error(
      "Solar System must contain exactly 8 planets."
    );
  }

  for (const planet of PLANETS) {
    if (
      !Number.isFinite(planet.au) ||
      planet.au <= 0
    ) {
      throw new Error(
        `Invalid orbital distance: ${planet.id}`
      );
    }

    if (
      !Number.isFinite(planet.periodDays) ||
      planet.periodDays <= 0
    ) {
      throw new Error(
        `Invalid orbital period: ${planet.id}`
      );
    }

    if (
      planet.eccentricity < 0 ||
      planet.eccentricity >= 1
    ) {
      throw new Error(
        `Invalid eccentricity: ${planet.id}`
      );
    }
  }
}

/* =========================================
   PART 17 — CLEANUP
========================================= */

function destroySolarSystem() {
  if (state.destroyed) return;

  state.destroyed = true;

  stopAnimation();

  resizeObserver?.disconnect();

  resizeObserver = null;

  activePointers.clear();

  dom.canvas.removeEventListener(
    "pointerdown",
    startPointer
  );

  dom.canvas.removeEventListener(
    "pointermove",
    movePointer
  );

  dom.canvas.removeEventListener(
    "pointerup",
    endPointer
  );

  dom.canvas.removeEventListener(
    "pointercancel",
    cancelPointer
  );

  dom.canvas.removeEventListener(
    "lostpointercapture",
    cancelPointer
  );

  dom.canvas.removeEventListener(
    "wheel",
    handleWheel
  );

  window.removeEventListener(
    "keydown",
    handleKeyboard
  );

  window.removeEventListener(
    "resize",
    resizeCanvas
  );

  window.removeEventListener(
    "orientationchange",
    resizeCanvas
  );

  document.removeEventListener(
    "visibilitychange",
    handleVisibilityChange
  );
}

/* =========================================
   PART 18 — FINAL INITIALIZATION
========================================= */

function initializeSolarSystem() {
  try {
    validateConfiguration();

    resizeCanvas();

    initializeResizeObserver();

    initializeAccessibility();

    bindPointerEvents();

    bindControls();

    populatePlanetSelect();

    setZoom(1);

    setPlayState(true);

    applyLanguage();

    updateInfoCard(state.selectedPlanet);

    updateToggleButtons();

    updateSpeedDisplay();

    startAnimation();

    console.info(
      `%c Solar System v${CONFIG.VERSION} `,
      "background:#0f172a;color:#38bdf8;padding:8px;font-weight:bold"
    );

    console.info(
      "Planets:", PLANETS.length
    );

    console.info(
      "Rendering engine: Canvas 2D"
    );

    console.info(
      "Orbital engine: Kepler equation"
    );

    console.info(
      "Input engine: Pointer Events"
    );

    return true;

  } catch (error) {
    console.error(
      "Solar System initialization failed:",
      error
    );

    return false;
  }
}

// Start application

initializeSolarSystem();