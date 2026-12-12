
"use strict";

/* ==========================================
   SYMPHONY OF THE SPHERES PRO
   VERSION 2.0
   ========================================== */

// 1. LANGUAGE SYSTEM

const translations = {
    sr: {
        langButton: "ENGLISH",
        main_title: "Symphony of the Spheres",
        main_desc: "KLIKNI NA PLANETU ZA TON • KLIKNI NA SUNCE ZA REMIX MODE",
        btn_audio_off: "Uključi Audio sistem",
        btn_audio_on: "Isključi Audio sistem 🔊",
        remix_off: "Remix Mode: OFF",
        remix_on: "Remix Mode: ON 🌟",
        planets: {
            Merkur: "Merkur",
            Venera: "Venera",
            Zemlja: "Zemlja",
            Mars: "Mars",
            Jupiter: "Jupiter",
            Saturn: "Saturn",
            Uran: "Uran",
            Neptun: "Neptun"
        }
    },

    en: {
        langButton: "SRPSKI",
        main_title: "Symphony of the Spheres",
        main_desc: "CLICK A PLANET FOR TONE • CLICK THE SUN FOR REMIX MODE",
        btn_audio_off: "Enable Audio System",
        btn_audio_on: "Disable Audio System 🔊",
        remix_off: "Remix Mode: OFF",
        remix_on: "Remix Mode: ON 🌟",
        planets: {
            Merkur: "Mercury",
            Venera: "Venus",
            Zemlja: "Earth",
            Mars: "Mars",
            Jupiter: "Jupiter",
            Saturn: "Saturn",
            Uran: "Uranus",
            Neptun: "Neptune"
        }
    }
};

let currentLang = "sr";

// 2. DOM ELEMENTS

const canvas = document.getElementById("solarSystem");

if (!canvas) {
    throw new Error("Canvas #solarSystem nije pronađen.");
}

const ctx = canvas.getContext("2d");

if (!ctx) {
    throw new Error("Canvas 2D context nije dostupan.");
}

const startBtn = document.getElementById("startAudioBtn");
const remixBtn = document.getElementById("remixBtn");
const langBtn = document.getElementById("langToggle");
const volumeControl = document.getElementById("volumeControl");

if (!startBtn || !remixBtn || !langBtn) {
    throw new Error("Nedostaje jedno ili više obaveznih dugmadi.");
}

// 3. GLOBAL SETTINGS

const SIZE = 480;
const CENTER = SIZE / 2;
const MAX_DPR = 2.5;
const MAX_VOICES = 8;

let audioCtx = null;
let masterGain = null;
let compressor = null;

let audioEnabled = false;
let remixMode = false;

let animationId = null;
let lastFrameTime = 0;
let sunPulse = 0;
let voiceCounter = 0;

const activeVoices = new Map();

let masterVolume = 0.35;

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

// 4. CANVAS RESPONSIVENESS

function resizeCanvas() {
    const dpr = Math.min(
        window.devicePixelRatio || 1,
        MAX_DPR
    );

    canvas.width = Math.round(SIZE * dpr);
    canvas.height = Math.round(SIZE * dpr);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.imageSmoothingEnabled = true;
}

resizeCanvas();

if ("ResizeObserver" in window) {
    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
} else {
    window.addEventListener("resize", resizeCanvas);
}

// 5. STARS

const stars = Array.from({ length: 100 }, () => ({
    x: Math.random() * SIZE,
    y: Math.random() * SIZE,
    radius: Math.random() * 1.3 + 0.2,
    alpha: Math.random() * 0.65 + 0.2,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: Math.random() * 0.8 + 0.2
}));

// 6. PLANETS

const planets = [
    {
        id: "Merkur",
        distance: 40,
        radius: 3.5,
        freq: 293.66,
        color: "#8c8c8c",
        lightColor: "#d4d4d4",
        angle: 0,
        speed: 0.035
    },
    {
        id: "Venera",
        distance: 62,
        radius: 5.5,
        freq: 329.63,
        color: "#c28e38",
        lightColor: "#f3d18c",
        angle: 1,
        speed: 0.025
    },
    {
        id: "Zemlja",
        distance: 85,
        radius: 6,
        freq: 392,
        color: "#2b7bb9",
        lightColor: "#6ac0ff",
        angle: 2,
        speed: 0.018
    },
    {
        id: "Mars",
        distance: 110,
        radius: 4.5,
        freq: 440,
        color: "#bd3813",
        lightColor: "#ff734d",
        angle: 3,
        speed: 0.014
    },
    {
        id: "Jupiter",
        distance: 145,
        radius: 10,
        freq: 220,
        color: "#b88654",
        lightColor: "#e6c29c",
        angle: 4,
        speed: 0.009
    },
    {
        id: "Saturn",
        distance: 180,
        radius: 8,
        freq: 246.94,
        color: "#d9c391",
        lightColor: "#faeec8",
        angle: 5,
        speed: 0.007,
        hasRings: true
    },
    {
        id: "Uran",
        distance: 210,
        radius: 6.5,
        freq: 349.23,
        color: "#51a2c7",
        lightColor: "#93d7f5",
        angle: 6,
        speed: 0.005
    },
    {
        id: "Neptun",
        distance: 235,
        radius: 6.5,
        freq: 196,
        color: "#223fa3",
        lightColor: "#6c88ff",
        angle: 7,
        speed: 0.004
    }
].map(planet => ({
    ...planet,
    pulse: 0
}));

// 7. AUDIO ENGINE

function initializeAudio() {
    if (audioCtx) return;

    const AudioContextClass =
        window.AudioContext ||
        window.webkitAudioContext;

    if (!AudioContextClass) {
        throw new Error("Web Audio API nije podržan.");
    }

    audioCtx = new AudioContextClass();

    masterGain = audioCtx.createGain();
    compressor = audioCtx.createDynamicsCompressor();

    masterGain.gain.value = masterVolume;

    compressor.threshold.value = -18;
    compressor.knee.value = 20;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.2;

    masterGain.connect(compressor);
    compressor.connect(audioCtx.destination);
}

async function enableAudio() {
    try {
        initializeAudio();

        if (audioCtx.state !== "running") {
            await audioCtx.resume();
        }

        audioEnabled = true;
        updateAudioButton();

    } catch (error) {
        console.error("Audio initialization error:", error);
        audioEnabled = false;
        updateAudioButton();
    }
}

function stopAllVoices() {
    if (!audioCtx) return;

    const now = audioCtx.currentTime;

    for (const [id, voice] of activeVoices) {
        try {
            voice.gain.gain.cancelScheduledValues(now);

            voice.gain.gain.setTargetAtTime(
                0.0001,
                now,
                0.025
            );

            voice.osc.stop(now + 0.12);
        } catch (_) {}
        
        activeVoices.delete(id);
    }
}

function disableAudio() {
    audioEnabled = false;
    stopAllVoices();
    updateAudioButton();
}

function updateAudioButton() {
    startBtn.textContent = audioEnabled
        ? translations[currentLang].btn_audio_on
        : translations[currentLang].btn_audio_off;

    startBtn.style.borderColor = audioEnabled
        ? "#50fa7b"
        : "#8be9fd";

    startBtn.style.color = audioEnabled
        ? "#50fa7b"
        : "#8be9fd";

    startBtn.setAttribute(
        "aria-pressed",
        String(audioEnabled)
    );
}

startBtn.addEventListener("click", () => {
    if (audioEnabled) {
        disableAudio();
    } else {
        enableAudio();
    }
});

// 8. MASTER VOLUME

function setMasterVolume(value) {
    masterVolume = Math.max(
        0,
        Math.min(1, Number(value))
    );

    if (masterGain && audioCtx) {
        masterGain.gain.setTargetAtTime(
            masterVolume,
            audioCtx.currentTime,
            0.04
        );
    }
}

if (volumeControl) {
    volumeControl.min = "0";
    volumeControl.max = "1";
    volumeControl.step = "0.01";
    volumeControl.value = String(masterVolume);

    volumeControl.addEventListener("input", event => {
        setMasterVolume(event.target.value);
    });
}

// 9. POLYPHONY CONTROL

function playTone(freq, type = "sine", duration = 1.2) {
    if (
        !audioEnabled ||
        !audioCtx ||
        audioCtx.state !== "running"
    ) {
        return;
    }

    if (activeVoices.size >= MAX_VOICES) {
        const oldestId = activeVoices.keys().next().value;
        const oldestVoice = activeVoices.get(oldestId);

        if (oldestVoice) {
            try {
                const now = audioCtx.currentTime;

                oldestVoice.gain.gain.cancelScheduledValues(now);

                oldestVoice.gain.gain.setTargetAtTime(
                    0.0001,
                    now,
                    0.015
                );

                oldestVoice.osc.stop(now + 0.08);
            } catch (_) {}
        }
    }

    const now = audioCtx.currentTime;
    const id = ++voiceCounter;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";

    filter.frequency.setValueAtTime(
        Math.min(freq * 5, 5000),
        now
    );

    filter.Q.value = 0.7;

    const attack = 0.025;
    const peak = 0.18;

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
        peak,
        now + attack
    );

    gain.gain.setValueAtTime(
        peak,
        now + attack + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + duration
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    activeVoices.set(id, { osc, gain });

    osc.onended = () => {
        activeVoices.delete(id);

        osc.disconnect();
        filter.disconnect();
        gain.disconnect();
    };

    osc.start(now);
    osc.stop(now + duration + 0.03);
}

// 10. REMIX MODE

function updateRemixButton() {
    remixBtn.textContent = remixMode
        ? translations[currentLang].remix_on
        : translations[currentLang].remix_off;

    remixBtn.style.borderColor = remixMode
        ? "#ff79c6"
        : "#8be9fd";

    remixBtn.style.color = remixMode
        ? "#ff79c6"
        : "#8be9fd";

    remixBtn.setAttribute(
        "aria-pressed",
        String(remixMode)
    );
}

function toggleRemix() {
    remixMode = !remixMode;

    updateRemixButton();

    if (remixMode && audioEnabled) {
        playTone(523.25, "triangle", 0.6);
    }
}

remixBtn.addEventListener("click", toggleRemix);

// 11. LANGUAGE SWITCHING

function toggleLanguage() {
    currentLang = currentLang === "sr" ? "en" : "sr";

    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-key]").forEach(element => {
        const key = element.dataset.key;

        if (key === "btn_audio") {
            element.textContent = audioEnabled
                ? translations[currentLang].btn_audio_on
                : translations[currentLang].btn_audio_off;

            return;
        }

        if (key === "btn_remix") {
            element.textContent = remixMode
                ? translations[currentLang].remix_on
                : translations[currentLang].remix_off;

            return;
        }

        const translation = translations[currentLang][key];

        if (typeof translation === "string") {
            element.textContent = translation;
        }
    });

    langBtn.textContent =
        translations[currentLang].langButton;

    updateAudioButton();
    updateRemixButton();
}

langBtn.addEventListener("click", toggleLanguage);

// 12. CANVAS INTERACTION

function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: (event.clientX - rect.left) * SIZE / rect.width,
        y: (event.clientY - rect.top) * SIZE / rect.height
    };
}

function getPlanetPosition(planet) {
    return {
        x: Math.cos(planet.angle) * planet.distance,
        y: Math.sin(planet.angle) * planet.distance
    };
}

function handleCanvasInteraction(event) {
    if (event.pointerType === "mouse" && event.button !== 0) {
        return;
    }

    const pointer = getPointerPosition(event);

    const x = pointer.x - CENTER;
    const y = pointer.y - CENTER;

    const centerDistance = Math.hypot(x, y);

    if (centerDistance <= 27) {
        toggleRemix();
        return;
    }

    let closestPlanet = null;
    let closestDistance = Infinity;

    for (const planet of planets) {
        const position = getPlanetPosition(planet);

        const distance = Math.hypot(
            x - position.x,
            y - position.y
        );

        if (
            distance <= planet.radius + 12 &&
            distance < closestDistance
        ) {
            closestPlanet = planet;
            closestDistance = distance;
        }
    }

    if (closestPlanet) {
        playTone(closestPlanet.freq, "sine", 1.4);

        closestPlanet.pulse = 15;

        canvas.setAttribute(
            "aria-label",
            translations[currentLang].planets[closestPlanet.id]
        );
    }
}

canvas.addEventListener(
    "pointerdown",
    handleCanvasInteraction
);

// 13. VISUAL HELPERS

function drawStars(time) {
    stars.forEach(star => {
        const twinkle = reducedMotion.matches
            ? 1
            : 0.7 + 0.3 * Math.sin(
                time * 0.001 * star.twinkleSpeed + star.phase
            );

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `rgba(255,255,255,${
            star.alpha * twinkle
        })`;

        ctx.fill();
    });
}

function drawSun() {
    sunPulse += reducedMotion.matches ? 0 : 0.04;

    const radius = remixMode
        ? 20 + Math.sin(sunPulse) * 5
        : 17;

    const color = remixMode
        ? "#ff79c6"
        : "#ffb86c";

    const glow = ctx.createRadialGradient(
        0, 0, radius * 0.3,
        0, 0, radius * 2.5
    );

    glow.addColorStop(0, color);
    glow.addColorStop(1, "rgba(255,184,108,0)");

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        radius * 2.5,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = glow;
    ctx.fill();

    ctx.beginPath();

    ctx.arc(
        0,
        0,
        radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = color;
    ctx.shadowBlur = 22;
    ctx.shadowColor = color;
    ctx.fill();

    ctx.shadowBlur = 0;
}

function drawPlanet(planet) {
    const { x, y } = getPlanetPosition(planet);

    // Orbit
    ctx.beginPath();

    ctx.arc(
        0,
        0,
        planet.distance,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle = "rgba(139,233,253,0.09)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Saturn rings
    if (planet.hasRings) {
        ctx.save();

        ctx.translate(x, y);
        ctx.rotate(planet.angle);

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            planet.radius + 8,
            planet.radius + 3,
            0.4,
            0,
            Math.PI * 2
        );

        ctx.strokeStyle = "rgba(217,195,145,0.75)";
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.restore();
    }

    // Planet glow
    ctx.beginPath();

    ctx.arc(
        x,
        y,
        planet.radius + 2,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = planet.lightColor;
    ctx.globalAlpha = 0.12;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Planet body
    ctx.beginPath();

    ctx.arc(
        x,
        y,
        planet.radius,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = planet.color;
    ctx.shadowBlur = 8;
    ctx.shadowColor = planet.lightColor;
    ctx.fill();

    ctx.shadowBlur = 0;

    // Planet name
    const localizedName =
        translations[currentLang].planets[planet.id];

    ctx.font = "10px Inter, sans-serif";
    ctx.fillStyle = "rgba(190,200,225,0.85)";
    ctx.textBaseline = "middle";

    ctx.fillText(
        localizedName,
        x + planet.radius + 5,
        y
    );

    // Pulse
    if (planet.pulse > 0) {
        ctx.beginPath();

        ctx.arc(
            x,
            y,
            planet.radius + planet.pulse,
            0,
            Math.PI * 2
        );

        ctx.strokeStyle = planet.lightColor;

        ctx.globalAlpha = Math.min(
            1,
            planet.pulse / 15
        );

        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.globalAlpha = 1;

        planet.pulse = Math.max(
            0,
            planet.pulse - 0.6
        );
    }
}

// 14. REMIX AUDIO GENERATOR

let remixTimer = 0;

function updateRemix(deltaTime) {
    if (!remixMode || !audioEnabled) return;

    remixTimer += deltaTime;

    if (remixTimer >= 900) {
        remixTimer = 0;

        if (Math.random() < 0.65) {
            const planet = planets[
                Math.floor(Math.random() * planets.length)
            ];

            playTone(
                planet.freq * 0.5,
                "triangle",
                1.5
            );
        }
    }
}

// 15. MAIN ANIMATION LOOP

function animate(timestamp) {
    if (document.hidden) {
        animationId = null;
        return;
    }

    const deltaTime = lastFrameTime
        ? Math.min(timestamp - lastFrameTime, 50)
        : 16.67;

    lastFrameTime = timestamp;

    const frameScale = deltaTime / 16.67;

    ctx.clearRect(0, 0, SIZE, SIZE);

    drawStars(timestamp);

    ctx.save();

    ctx.translate(CENTER, CENTER);

    drawSun();

    planets.forEach(planet => {
        const motionFactor = reducedMotion.matches
            ? 0.25
            : remixMode ? 2.5 : 1;

        planet.angle +=
            planet.speed * motionFactor * frameScale;

        drawPlanet(planet);
    });

    updateRemix(deltaTime);

    ctx.restore();

    animationId = requestAnimationFrame(animate);
}

// 16. VISIBILITY MANAGEMENT

document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
        if (animationId !== null) {
            cancelAnimationFrame(animationId);
            animationId = null;
        }

        lastFrameTime = 0;

    } else if (animationId === null) {
        lastFrameTime = 0;

        animationId = requestAnimationFrame(animate);
    }
});

// 17. INITIALIZATION

function initializeApp() {
    updateAudioButton();
    updateRemixButton();

    langBtn.textContent =
        translations[currentLang].langButton;

    canvas.style.touchAction = "pan-y";
    canvas.style.display = "block";
    canvas.style.maxWidth = "100%";
    canvas.style.height = "auto";

    if (!document.hidden) {
        animationId = requestAnimationFrame(animate);
    }
}

initializeApp();
