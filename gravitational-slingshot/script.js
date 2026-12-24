"use strict";

/* =========================================
   1. ELEMENTS AND CONFIGURATION
========================================= */

const canvas = document.getElementById("spaceCanvas");
const ctx = canvas.getContext("2d");

const langBtn = document.getElementById("lang-btn");
const levelText = document.getElementById("level-text");
const statusText = document.getElementById("status-text");
const speedText = document.getElementById("speed-text");
const fuelText = document.getElementById("fuel-text");
const attemptText = document.getElementById("attempt-text");

const messageBox = document.getElementById("game-message");
const messageTitle = document.getElementById("message-title");
const messageDescription = document.getElementById("message-description");
const messageBtn = document.getElementById("message-btn");

const restartBtn = document.getElementById("restart-btn");
const nextBtn = document.getElementById("next-btn");

const WIDTH = 1000;
const HEIGHT = 650;

const G = 0.65;
const SUN_MASS = 5000;
const BASE_DT = 0.5;

const MAX_LEVELS = 10;
const MAX_AIM_POWER = 5.5;
const BOOST_POWER = 1.8;

let currentLevel = 1;
let currentLang = "sr";

let attempts = 0;
let dt = BASE_DT;

let lastFrameTime = null;
let animationId = null;

let gameState = "aiming";
let isAiming = false;

let aimX = -2.5;
let aimY = 2.5;

let stars = [];
let planets = [];
let asteroids = [];

let messageAction = null;

let target = {
    x: 900,
    y: 100,
    radius: 45
};

let belt = {
    min: 0,
    max: 0,
    lethal: false
};

let sun = {
    x: 500,
    y: 325,
    radius: 35,
    mass: SUN_MASS
};

const earth = {
    x: 150,
    y: 500,
    radius: 10
};

let ship = {
    x: earth.x,
    y: earth.y,
    vx: 0,
    vy: 0,
    radius: 6,
    active: false,
    fuel: 1,
    trail: []
};

/* =========================================
   2. TRANSLATIONS
========================================= */

const translations = {

    sr: {
        lang: "EN",
        subtitle: "Gravitaciona svemirska misija",
        level: "Nivo",
        speed: "Brzina",
        fuel: "Gorivo",
        attempts: "Pokušaji",
        controls: "Kontrole",

        hint: "Povuci mišem od letelice da odrediš pravac lansiranja.",
        keyboard: "Strelice – ciljanje | Enter – lansiranje | Space – impuls | R – restart",

        restart: "↻ Restart",
        next: "Sledeći nivo →",
        launch: "🚀 Letelica je lansirana!",
        aiming: "🛰️ Namesti ugao i lansiraj!",
        flight: "🚀 Letelica u letu!",
        boost: "⚡ Impuls aktiviran!",
        fuelEmpty: "Gorivo: ❌ Prazno",
        fuelActive: "Gorivo: 🔋 1",

        target: "🎯 CILJ",
        earth: "Zemlja",
        sun: "Sunce",

        crashed: "💥 Sudar sa",
        asteroidCrash: "💥 Letelica je uništena u asteroidnom pojasu!",
        lost: "❌ Letelica je izgubljena u svemiru!",
        success: "🎉 NIVO ZAVRŠEN!",
        win: "🏆 ČESTITAMO! Završio si svih 10 nivoa!",

        retryTitle: "Misija nije uspela",
        retryDescription: "Pokušaj ponovo i promeni putanju letelice.",
        retry: "Pokušaj ponovo",

        successDescription: "Uspešno si stigao do cilja!",
        continue: "Sledeći nivo",

        winTitle: "Svemirski šampion!",
        winDescription: "Uspešno si završio svih 10 gravitacionih misija.",

        planetNames: {
            mars: "Mars",
            jupiter: "Jupiter",
            saturn: "Saturn",
            uranus: "Uran",
            neptune: "Neptun",
            venus: "Venera",
            mercury: "Merkur"
        }
    },

    en: {
        lang: "SR",
        subtitle: "Gravitational space mission",
        level: "Level",
        speed: "Speed",
        fuel: "Fuel",
        attempts: "Attempts",
        controls: "Controls",

        hint: "Drag away from the spacecraft to set your launch direction.",
        keyboard: "Arrows – aim | Enter – launch | Space – boost | R – restart",

        restart: "↻ Restart",
        next: "Next level →",
        launch: "🚀 Spacecraft launched!",
        aiming: "🛰️ Set your angle and launch!",
        flight: "🚀 Spacecraft in flight!",
        boost: "⚡ Boost activated!",
        fuelEmpty: "Fuel: ❌ Empty",
        fuelActive: "Fuel: 🔋 1",

        target: "🎯 TARGET",
        earth: "Earth",
        sun: "Sun",

        crashed: "💥 Collision with",
        asteroidCrash: "💥 The spacecraft was destroyed in the asteroid belt!",
        lost: "❌ The spacecraft was lost in space!",
        success: "🎉 LEVEL COMPLETED!",
        win: "🏆 CONGRATULATIONS! You completed all 10 levels!",

        retryTitle: "Mission failed",
        retryDescription: "Try again and adjust the spacecraft trajectory.",
        retry: "Try again",

        successDescription: "You successfully reached the target!",
        continue: "Next level",

        winTitle: "Space champion!",
        winDescription: "You completed all 10 gravitational missions.",

        planetNames: {
            mars: "Mars",
            jupiter: "Jupiter",
            saturn: "Saturn",
            uranus: "Uranus",
            neptune: "Neptune",
            venus: "Venus",
            mercury: "Mercury"
        }
    }
};

/* =========================================
   3. LANGUAGE SYSTEM
========================================= */

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem("galisphere_lang");
        return saved === "en" ? "en" : "sr";
    } catch (error) {
        return "sr";
    }
}

function saveLanguage() {
    try {
        localStorage.setItem("galisphere_lang", currentLang);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }
}

function applyLanguage() {

    const t = translations[currentLang];

    document.documentElement.lang = currentLang;

    langBtn.textContent = t.lang;

    document.getElementById("subtitle").textContent = t.subtitle;
    document.getElementById("controls-title").textContent = t.controls;
    document.getElementById("controls-hint").textContent = t.hint;
    document.getElementById("keyboard-hint").textContent = t.keyboard;

    restartBtn.textContent = t.restart;
    nextBtn.textContent = t.next;

    updateInterface();
    draw();
}

function updateInterface() {

    const t = translations[currentLang];

    levelText.textContent =
        `${t.level}: ${currentLevel} / ${MAX_LEVELS}`;

    speedText.textContent =
        `${t.speed}: ${(Math.hypot(ship.vx, ship.vy) * 2).toFixed(1)} km/s`;

    fuelText.textContent =
        ship.fuel > 0 ? t.fuelActive : t.fuelEmpty;

    attemptText.textContent =
        `${t.attempts}: ${attempts}`;

    if (gameState === "aiming") {
        statusText.textContent = t.aiming;
    } else if (gameState === "flight") {
        statusText.textContent = t.flight;
    }
}

langBtn.addEventListener("click", () => {

    currentLang = currentLang === "sr" ? "en" : "sr";

    saveLanguage();
    applyLanguage();
});

/* =========================================
   4. STAR FIELD
========================================= */

function createStars() {

    stars = [];

    for (let i = 0; i < 180; i++) {

        stars.push({
            x: Math.random() * WIDTH,
            y: Math.random() * HEIGHT,
            size: Math.random() * 2 + 0.4,
            alpha: Math.random() * 0.8 + 0.2
        });
    }
}

/* =========================================
   5. LEVEL DEFINITIONS
========================================= */

const levelConfigs = [

    {
        name: "Jupiter's Slingshot",
        target: [900, 100],
        belt: [245, 255, false],
        planets: [
            ["mars", 210, 1.0, 14, 140, "#ff4500"],
            ["jupiter", 290, 3.5, 26, 650, "#e0a96d"],
            ["saturn", 380, 5.2, 22, 480, "#f4e2bb"]
        ]
    },

    {
        name: "Asteroid Crossing",
        target: [850, 550],
        belt: [215, 235, true],
        planets: [
            ["jupiter", 260, 0.5, 20, 500, "#e0a96d"],
            ["uranus", 340, 4.0, 18, 400, "#48cae4"]
        ]
    },

    {
        name: "Gravity Maze",
        target: [920, 80],
        belt: [220, 240, true],
        planets: [
            ["mars", 180, 2.0, 15, 300, "#ff4500"],
            ["jupiter", 270, 5.0, 24, 600, "#e0a96d"],
            ["saturn", 360, 1.2, 18, 450, "#f4e2bb"]
        ]
    },

    {
        name: "Venus Orbit",
        target: [900, 570],
        belt: [180, 195, false],
        planets: [
            ["venus", 190, 0.8, 19, 400, "#d9a441"],
            ["jupiter", 300, 2.7, 27, 700, "#e0a96d"],
            ["uranus", 390, 5.5, 18, 350, "#48cae4"]
        ]
    },

    {
        name: "Saturn's Ring",
        target: [80, 100],
        belt: [250, 270, true],
        planets: [
            ["saturn", 210, 2.4, 24, 550, "#f4e2bb"],
            ["mars", 310, 4.8, 14, 220, "#ff4500"],
            ["neptune", 400, 0.4, 20, 500, "#4169e1"]
        ]
    },

    {
        name: "Deep Space",
        target: [900, 320],
        belt: [150, 170, true],
        planets: [
            ["jupiter", 180, 1.1, 25, 750, "#e0a96d"],
            ["neptune", 290, 3.6, 21, 600, "#4169e1"],
            ["uranus", 400, 5.3, 19, 450, "#48cae4"]
        ]
    },

    {
        name: "Double Gravity",
        target: [100, 80],
        belt: [230, 250, true],
        planets: [
            ["jupiter", 220, 0.2, 27, 800, "#e0a96d"],
            ["saturn", 330, 2.7, 22, 650, "#f4e2bb"],
            ["venus", 410, 5.5, 18, 350, "#d9a441"]
        ]
    },

    {
        name: "Planetary Trap",
        target: [900, 580],
        belt: [190, 210, true],
        planets: [
            ["mars", 180, 1.5, 15, 350, "#ff4500"],
            ["jupiter", 260, 4.2, 27, 850, "#e0a96d"],
            ["neptune", 360, 0.3, 21, 650, "#4169e1"],
            ["uranus", 430, 5.4, 17, 400, "#48cae4"]
        ]
    },

    {
        name: "Solar Escape",
        target: [80, 550],
        belt: [260, 280, true],
        planets: [
            ["saturn", 210, 0.7, 23, 700, "#f4e2bb"],
            ["jupiter", 320, 3.1, 28, 900, "#e0a96d"],
            ["mars", 420, 5.1, 15, 300, "#ff4500"]
        ]
    },

    {
        name: "The Final Slingshot",
        target: [920, 70],
        belt: [210, 240, true],
        planets: [
            ["venus", 170, 0.5, 19, 450, "#d9a441"],
            ["jupiter", 240, 2.4, 28, 1000, "#e0a96d"],
            ["saturn", 330, 4.5, 24, 800, "#f4e2bb"],
            ["neptune", 420, 5.8, 21, 650, "#4169e1"]
        ]
    }
];

/* =========================================
   6. PHYSICS AND GRAVITY
========================================= */

function calculateGravity(x, y, bodies, includeSun = true) {

    let ax = 0;
    let ay = 0;

    if (includeSun) {

        const dx = sun.x - x;
        const dy = sun.y - y;

        const distSq = dx * dx + dy * dy + 1000;
        const dist = Math.sqrt(distSq);

        const force = G * sun.mass / distSq;

        ax += dx / dist * force;
        ay += dy / dist * force;
    }

    for (const p of bodies) {

        const dx = p.x - x;
        const dy = p.y - y;

        const distSq = dx * dx + dy * dy + 300;
        const dist = Math.sqrt(distSq);

        const force = G * p.mass / distSq;

        ax += dx / dist * force;
        ay += dy / dist * force;
    }

    return { ax, ay };
}

/* =========================================
   7. PLANET ORBITS
========================================= */

function updatePlanetsPositions(timeStep = 1) {

    for (const p of planets) {

        p.angle += p.orbitalSpeed * timeStep;

        p.x = sun.x + Math.cos(p.angle) * p.distance;
        p.y = sun.y + Math.sin(p.angle) * p.distance;
    }
}

/* =========================================
   8. LOAD LEVEL
========================================= */

function loadLevel(level) {

    currentLevel = Math.max(1, Math.min(MAX_LEVELS, level));

    const config = levelConfigs[currentLevel - 1];

    planets = config.planets.map(data => ({

        nameKey: data[0],
        distance: data[1],
        angle: data[2],
        radius: data[3],
        mass: data[4],
        color: data[5],

        orbitalSpeed: 0.012 * Math.sqrt(300 / data[1]),

        x: 0,
        y: 0
    }));

    target = {
        x: config.target[0],
        y: config.target[1],
        radius: Math.max(35, 52 - currentLevel)
    };

    belt = {
        min: config.belt[0],
        max: config.belt[1],
        lethal: config.belt[2]
    };

    updatePlanetsPositions(0);

    resetShip();

    attempts = 0;

    gameState = "aiming";

    messageBox.hidden = true;
    nextBtn.disabled = true;

    aimX = -2.5;
    aimY = 2.5;

    updateInterface();
    setStatus("aiming");

    draw();
}

/* =========================================
   9. RESET SHIP
========================================= */

function resetShip() {

    ship.x = earth.x;
    ship.y = earth.y;

    ship.vx = 0;
    ship.vy = 0;

    ship.active = false;
    ship.fuel = 1;

    ship.trail = [{
        x: ship.x,
        y: ship.y
    }];

    isAiming = false;

    gameState = "aiming";

    updateInterface();
}

/* =========================================
   10. STATUS SYSTEM
========================================= */

function setStatus(type, extra = "") {

    const t = translations[currentLang];

    if (type === "aiming") statusText.textContent = t.aiming;
    if (type === "flight") statusText.textContent = t.flight;
    if (type === "boost") statusText.textContent = t.boost;
    if (type === "crash") statusText.textContent = `${t.crashed} ${extra}!`;
    if (type === "asteroid") statusText.textContent = t.asteroidCrash;
    if (type === "lost") statusText.textContent = t.lost;
    if (type === "success") statusText.textContent = t.success;
    if (type === "win") statusText.textContent = t.win;
}

/* =========================================
   11. TRAJECTORY PREDICTION
========================================= */

function calculateTrajectory(startVx, startVy) {

    const path = [];

    let x = earth.x;
    let y = earth.y;

    let vx = startVx;
    let vy = startVy;

    const predictionPlanets = planets.map(p => ({ ...p }));

    for (let i = 0; i < 700; i++) {

        path.push({ x, y });

        const gravity = calculateGravity(x, y, predictionPlanets);

        vx += gravity.ax * 0.35;
        vy += gravity.ay * 0.35;

        x += vx * 0.35;
        y += vy * 0.35;

        for (const p of predictionPlanets) {

            p.angle += p.orbitalSpeed * 0.35;

            p.x = sun.x + Math.cos(p.angle) * p.distance;
            p.y = sun.y + Math.sin(p.angle) * p.distance;
        }

        const sunDistance = Math.hypot(x - sun.x, y - sun.y);

        if (sunDistance < sun.radius + 8) break;

        if (
            x < -100 || x > WIDTH + 100 ||
            y < -100 || y > HEIGHT + 100
        ) break;

        const collision = predictionPlanets.some(p =>
            Math.hypot(x - p.x, y - p.y) < p.radius + 8
        );

        if (collision) break;

        if (belt.lethal && sunDistance > belt.min && sunDistance < belt.max) {
            break;
        }

        if (Math.hypot(x - target.x, y - target.y) < target.radius) {
            break;
        }
    }

    return path;
}

/* =========================================
   12. LAUNCH
========================================= */

function launchShip() {

    if (gameState !== "aiming") return;

    let vx = -aimX;
    let vy = -aimY;

    const magnitude = Math.hypot(vx, vy);

    if (magnitude < 0.5) return;

    const scale = Math.min(1, MAX_AIM_POWER / magnitude);

    vx *= scale;
    vy *= scale;

    ship.x = earth.x;
    ship.y = earth.y;

    ship.vx = vx;
    ship.vy = vy;

    ship.active = true;
    ship.fuel = 1;

    ship.trail = [{
        x: ship.x,
        y: ship.y
    }];

    attempts++;

    gameState = "flight";

    setStatus("flight");
    updateInterface();

    playSound(180);
}

/* =========================================
   13. ENGINE BOOST
========================================= */

function activateBoost() {

    if (gameState !== "flight" || ship.fuel <= 0) return;

    const speed = Math.hypot(ship.vx, ship.vy);

    if (speed < 0.001) return;

    const nx = ship.vx / speed;
    const ny = ship.vy / speed;

    ship.vx += nx * BOOST_POWER;
    ship.vy += ny * BOOST_POWER;

    ship.fuel = 0;

    setStatus("boost");
    updateInterface();

    playSound(450);
}

/* =========================================
   14. FINISH MISSION
========================================= */

function finishMission(type, extra = "") {

    if (gameState !== "flight") return;

    ship.active = false;
    gameState = type;

    setStatus(type, extra);

    if (type === "success") {

        playSound(650);

        if (currentLevel === MAX_LEVELS) {

            gameState = "win";
            setStatus("win");

            showMessage(
                translations[currentLang].winTitle,
                translations[currentLang].winDescription,
                () => loadLevel(1)
            );

            return;
        }

        showMessage(
            translations[currentLang].success,
            translations[currentLang].successDescription,
            () => loadLevel(currentLevel + 1)
        );

        nextBtn.disabled = false;

        return;
    }

    playSound(type === "crash" ? 80 : 60);

    showMessage(
        translations[currentLang].retryTitle,
        translations[currentLang].retryDescription,
        () => restartLevel()
    );
}

/* =========================================
   15. MESSAGE WINDOW
========================================= */

function showMessage(title, description, action) {

    messageTitle.textContent = title;
    messageDescription.textContent = description;

    messageAction = action;

    messageBtn.textContent =
        gameState === "success" || gameState === "win"
            ? translations[currentLang].continue
            : translations[currentLang].retry;

    messageBox.hidden = false;
}

messageBtn.addEventListener("click", () => {

    if (typeof messageAction !== "function") return;

    const action = messageAction;

    messageAction = null;
    messageBox.hidden = true;

    action();
});

/* =========================================
   16. RESTART LEVEL
========================================= */

function restartLevel() {

    const previousAttempts = attempts;

    loadLevel(currentLevel);

    attempts = previousAttempts + 1;

    updateInterface();
}

/* =========================================
   17. MAIN UPDATE
========================================= */

function update() {

    if (gameState !== "flight" || !ship.active) return;

    const gravity = calculateGravity(
        ship.x,
        ship.y,
        planets
    );

    ship.vx += gravity.ax * dt;
    ship.vy += gravity.ay * dt;

    ship.x += ship.vx * dt;
    ship.y += ship.vy * dt;

    ship.trail.push({
        x: ship.x,
        y: ship.y
    });

    if (ship.trail.length > 90) {
        ship.trail.shift();
    }

    const speed = Math.hypot(ship.vx, ship.vy);

    speedText.textContent =
        `${translations[currentLang].speed}: ${(speed * 2).toFixed(1)} km/s`;

    const sunDistance = Math.hypot(
        ship.x - sun.x,
        ship.y - sun.y
    );

    if (sunDistance < sun.radius + ship.radius) {
        finishMission("crash", translations[currentLang].sun);
        return;
    }

    for (const p of planets) {

        const distance = Math.hypot(
            ship.x - p.x,
            ship.y - p.y
        );

        if (distance < p.radius + ship.radius) {

            finishMission(
                "crash",
                translations[currentLang].planetNames[p.nameKey]
            );

            return;
        }
    }

    if (
        belt.lethal &&
        sunDistance > belt.min &&
        sunDistance < belt.max
    ) {
        finishMission("asteroid");
        return;
    }

    const targetDistance = Math.hypot(
        ship.x - target.x,
        ship.y - target.y
    );

    if (targetDistance < target.radius) {
        finishMission("success");
        return;
    }

    if (
        ship.x < -60 || ship.x > WIDTH + 60 ||
        ship.y < -60 || ship.y > HEIGHT + 60
    ) {
        finishMission("lost");
        return;
    }

    updateInterface();
}

/* =========================================
   18. DRAW BACKGROUND
========================================= */

function drawBackground() {

    const gradient = ctx.createRadialGradient(
        WIDTH / 2,
        HEIGHT / 2,
        20,
        WIDTH / 2,
        HEIGHT / 2,
        750
    );

    gradient.addColorStop(0, "#10172d");
    gradient.addColorStop(1, "#02030a");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, WIDTH, HEIGHT);

    for (const star of stars) {

        ctx.globalAlpha = star.alpha;
        ctx.fillStyle = "#ffffff";

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.globalAlpha = 1;
}

/* =========================================
   19. DRAW SUN
========================================= */

function drawSun() {

    const glow = ctx.createRadialGradient(
        sun.x, sun.y, 5,
        sun.x, sun.y, 90
    );

    glow.addColorStop(0, "rgba(255,220,80,0.5)");
    glow.addColorStop(1, "rgba(255,100,0,0)");

    ctx.fillStyle = glow;

    ctx.beginPath();
    ctx.arc(sun.x, sun.y, 90, 0, Math.PI * 2);
    ctx.fill();

    const gradient = ctx.createRadialGradient(
        sun.x - 10,
        sun.y - 12,
        3,
        sun.x,
        sun.y,
        sun.radius
    );

    gradient.addColorStop(0, "#fff5a0");
    gradient.addColorStop(0.5, "#ffb000");
    gradient.addColorStop(1, "#e44c00");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.arc(sun.x, sun.y, sun.radius, 0, Math.PI * 2);
    ctx.fill();
}

/* =========================================
   20. DRAW ASTEROID BELT
========================================= */

function drawBelt() {

    if (!belt.max) return;

    ctx.save();

    ctx.strokeStyle = belt.lethal
        ? "rgba(255,55,55,0.32)"
        : "rgba(160,180,210,0.15)";

    ctx.lineWidth = belt.max - belt.min;

    ctx.beginPath();

    ctx.arc(
        sun.x,
        sun.y,
        (belt.min + belt.max) / 2,
        0,
        Math.PI * 2
    );

    ctx.stroke();

    ctx.setLineDash([5, 10]);

    ctx.strokeStyle = belt.lethal
        ? "rgba(255,80,80,0.65)"
        : "rgba(180,190,220,0.3)";

    ctx.lineWidth = 1;

    ctx.beginPath();
    ctx.arc(sun.x, sun.y, belt.min, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sun.x, sun.y, belt.max, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
}

/* =========================================
   21. DRAW PLANETS
========================================= */

function drawPlanets() {

    for (const p of planets) {

        ctx.strokeStyle = "rgba(255,255,255,0.07)";
        ctx.lineWidth = 1;

        ctx.beginPath();
        ctx.arc(sun.x, sun.y, p.distance, 0, Math.PI * 2);
        ctx.stroke();

        const glow = ctx.createRadialGradient(
            p.x, p.y, 2,
            p.x, p.y, p.radius * 3
        );

        glow.addColorStop(0, p.color + "55");
        glow.addColorStop(1, "transparent");

        ctx.fillStyle = glow;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        if (p.nameKey === "saturn") {

            ctx.strokeStyle = "#d6c3a0";
            ctx.lineWidth = 4;

            ctx.beginPath();

            ctx.ellipse(
                p.x, p.y,
                p.radius * 1.8,
                p.radius * 0.55,
                -0.3,
                0,
                Math.PI * 2
            );

            ctx.stroke();
        }

        ctx.fillStyle = "#e0e8ff";
        ctx.font = "12px Arial";

        ctx.fillText(
            translations[currentLang].planetNames[p.nameKey],
            p.x + p.radius + 5,
            p.y + 4
        );
    }
}

/* =========================================
   22. DRAW EARTH
========================================= */

function drawEarth() {

    const gradient = ctx.createRadialGradient(
        earth.x - 3,
        earth.y - 3,
        1,
        earth.x,
        earth.y,
        earth.radius
    );

    gradient.addColorStop(0, "#8be9ff");
    gradient.addColorStop(0.6, "#2476ee");
    gradient.addColorStop(1, "#10245e");

    ctx.fillStyle = gradient;

    ctx.beginPath();
    ctx.arc(earth.x, earth.y, earth.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "12px Arial";

    ctx.fillText(
        translations[currentLang].earth,
        earth.x - 25,
        earth.y + 25
    );
}

/* =========================================
   23. DRAW TARGET
========================================= */

function drawTarget() {

    const pulse = 1 + Math.sin(Date.now() / 250) * 0.08;

    ctx.save();

    ctx.translate(target.x, target.y);
    ctx.scale(pulse, pulse);

    ctx.strokeStyle = "#00ff88";
    ctx.lineWidth = 2;

    ctx.fillStyle = "rgba(0,255,120,0.08)";

    ctx.beginPath();
    ctx.arc(0, 0, target.radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "rgba(0,255,120,0.5)";

    ctx.beginPath();
    ctx.arc(0, 0, target.radius * 0.65, 0, Math.PI * 2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-target.radius - 10, 0);
    ctx.lineTo(target.radius + 10, 0);
    ctx.moveTo(0, -target.radius - 10);
    ctx.lineTo(0, target.radius + 10);
    ctx.stroke();

    ctx.fillStyle = "#00ff88";
    ctx.font = "bold 12px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        translations[currentLang].target,
        0,
        -target.radius - 16
    );

    ctx.restore();
}

/* =========================================
   24. DRAW PREDICTION
========================================= */

function drawPrediction() {

    if (gameState !== "aiming" || isAiming) return;

    const magnitude = Math.hypot(aimX, aimY);

    if (magnitude < 0.3) return;

    const scale = Math.min(1, MAX_AIM_POWER / magnitude);

    const path = calculateTrajectory(
        -aimX * scale,
        -aimY * scale
    );

    if (path.length < 2) return;

    ctx.save();

    ctx.strokeStyle = "rgba(0,243,255,0.65)";
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 7]);

    ctx.beginPath();

    path.forEach((point, index) => {

        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    });

    ctx.stroke();
    ctx.restore();
}

/* =========================================
   25. DRAW AIMING
========================================= */

function drawAiming() {

    if (gameState !== "aiming") return;

    let endX = earth.x - aimX * 28;
    let endY = earth.y - aimY * 28;

    if (isAiming) {
        endX = earth.x + aimX;
        endY = earth.y + aimY;
    }

    ctx.save();

    ctx.strokeStyle = "#00f3ff";
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(earth.x, earth.y);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    ctx.fillStyle = "#00f3ff";

    ctx.beginPath();
    ctx.arc(endX, endY, 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

/* =========================================
   26. DRAW SHIP TRAIL
========================================= */

function drawTrail() {

    if (ship.trail.length < 2) return;

    ctx.save();

    ctx.beginPath();
    ctx.strokeStyle = "#00eaff";
    ctx.lineWidth = 2;

    ship.trail.forEach((point, index) => {

        if (index === 0) {
            ctx.moveTo(point.x, point.y);
        } else {
            ctx.lineTo(point.x, point.y);
        }
    });

    ctx.stroke();
    ctx.restore();
}

/* =========================================
   27. DRAW SHIP
========================================= */

function drawShip() {

    ctx.save();

    ctx.translate(ship.x, ship.y);

    if (ship.active) {
        ctx.rotate(Math.atan2(ship.vy, ship.vx));
    }

    if (ship.active && ship.fuel > 0) {

        ctx.fillStyle = "#ff9d00";

        ctx.beginPath();
        ctx.moveTo(-5, 0);
        ctx.lineTo(-17, -5);
        ctx.lineTo(-14, 0);
        ctx.lineTo(-17, 5);
        ctx.closePath();
        ctx.fill();
    }

    ctx.fillStyle = "#ffffff";

    ctx.beginPath();
    ctx.moveTo(9, 0);
    ctx.lineTo(-6, -5);
    ctx.lineTo(-4, 0);
    ctx.lineTo(-6, 5);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
}

/* =========================================
   28. DRAW COMPLETE GAME
========================================= */

function draw() {

    ctx.clearRect(0, 0, WIDTH, HEIGHT);

    drawBackground();
    drawPrediction();
    drawTarget();
    drawBelt();
    drawSun();
    drawPlanets();
    drawEarth();
    drawAiming();
    drawTrail();
    drawShip();
}

/* =========================================
   29. CANVAS COORDINATES
========================================= */

function getCanvasCoordinates(event) {

    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * WIDTH / rect.width,
        y: (event.clientY - rect.top) * HEIGHT / rect.height
    };
}

/* =========================================
   30. MOUSE AND TOUCH CONTROLS
========================================= */

canvas.style.touchAction = "none";

canvas.addEventListener("pointerdown", event => {

    if (gameState === "aiming") {

        const pos = getCanvasCoordinates(event);

        if (
            Math.hypot(
                pos.x - earth.x,
                pos.y - earth.y
            ) < 55
        ) {

            isAiming = true;

            canvas.setPointerCapture(event.pointerId);

            aimX = pos.x - earth.x;
            aimY = pos.y - earth.y;

            draw();
        }
    }

    if (gameState === "flight") {
        activateBoost();
    }
});

canvas.addEventListener("pointermove", event => {

    if (!isAiming) return;

    const pos = getCanvasCoordinates(event);

    aimX = pos.x - earth.x;
    aimY = pos.y - earth.y;

    const magnitude = Math.hypot(aimX, aimY);

    if (magnitude > 150) {

        aimX = aimX / magnitude * 150;
        aimY = aimY / magnitude * 150;
    }

    draw();
});

canvas.addEventListener("pointerup", event => {

    if (!isAiming) return;

    const pos = getCanvasCoordinates(event);

    aimX = pos.x - earth.x;
    aimY = pos.y - earth.y;

    isAiming = false;

    launchShip();
    draw();
});

canvas.addEventListener("pointercancel", () => {

    isAiming = false;
    draw();
});

/* =========================================
   31. KEYBOARD CONTROLS
========================================= */

const keys = new Set();

window.addEventListener("keydown", event => {

    const key = event.key.toLowerCase();

    if (
        ["arrowup", "arrowdown", "arrowleft", "arrowright", " "]
        .includes(key)
    ) {
        event.preventDefault();
    }

    if (keys.has(key)) return;

    keys.add(key);

    if (key === "enter") launchShip();

    if (key === " " || key === "spacebar") {
        activateBoost();
    }

    if (key === "r") restartLevel();

    if (key === "n" && gameState === "success") {
        loadLevel(currentLevel + 1);
    }
});

window.addEventListener("keyup", event => {
    keys.delete(event.key.toLowerCase());
});

function updateKeyboardAim() {

    if (gameState !== "aiming") return;

    const step = 0.12;

    if (keys.has("arrowleft")) aimX -= step;
    if (keys.has("arrowright")) aimX += step;
    if (keys.has("arrowup")) aimY -= step;
    if (keys.has("arrowdown")) aimY += step;

    const magnitude = Math.hypot(aimX, aimY);

    if (magnitude > 5.5) {
        aimX = aimX / magnitude * 5.5;
        aimY = aimY / magnitude * 5.5;
    }
}

/* =========================================
   32. GAME BUTTONS
========================================= */

restartBtn.addEventListener("click", restartLevel);

nextBtn.addEventListener("click", () => {

    if (currentLevel < MAX_LEVELS && gameState === "success") {
        loadLevel(currentLevel + 1);
    }
});

/* =========================================
   33. AUDIO SYSTEM
========================================= */

let audioContext = null;

function playSound(frequency = 300) {

    try {

        const AudioClass =
            window.AudioContext ||
            window.webkitAudioContext;

        if (!AudioClass) return;

        if (!audioContext) {
            audioContext = new AudioClass();
        }

        if (audioContext.state === "suspended") {
            audioContext.resume().catch(() => {});
        }

        if (audioContext.state !== "running") return;

        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(
            0.08,
            audioContext.currentTime
        );

        gain.gain.exponentialRampToValueAtTime(
            0.001,
            audioContext.currentTime + 0.2
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start();
        oscillator.stop(audioContext.currentTime + 0.2);

    } catch (error) {
        console.warn("Audio unavailable:", error);
    }
}

/* =========================================
   34. RESPONSIVE CANVAS
========================================= */

function resizeCanvas() {

    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

    const dpr = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    ctx.setTransform(
        canvas.width / WIDTH,
        0,
        0,
        canvas.height / HEIGHT,
        0,
        0
    );

    draw();
}

window.addEventListener("resize", resizeCanvas);

if ("ResizeObserver" in window) {

    const observer = new ResizeObserver(() => {
        resizeCanvas();
    });

    observer.observe(canvas);
}

/* =========================================
   35. MAIN GAME LOOP
========================================= */

function loop(timestamp) {

    if (lastFrameTime === null) {
        lastFrameTime = timestamp;
    }

    const elapsed = Math.min(
        timestamp - lastFrameTime,
        50
    );

    lastFrameTime = timestamp;

    dt = elapsed / 16.67;

    // Planete se pomeraju u svakom frejmu.
    updatePlanetsPositions(dt);

    // Tastatura.
    updateKeyboardAim();

    // Fizika letelice.
    update();

    // Crtanje cele scene.
    draw();

    animationId = requestAnimationFrame(loop);
}

/* =========================================
   36. INITIALIZATION
========================================= */

function initGame() {

    currentLang = getSavedLanguage();

    createStars();

    loadLevel(1);

    applyLanguage();

    resizeCanvas();

    canvas.focus({ preventScroll: true });

    if (animationId !== null) {
        cancelAnimationFrame(animationId);
    }

    lastFrameTime = null;

    animationId = requestAnimationFrame(loop);

    console.log(
        "Gravitational Slingshot initialized successfully."
    );
}

initGame();