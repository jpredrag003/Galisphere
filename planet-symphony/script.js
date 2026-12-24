
"use strict";

/* ==========================================
   SYMPHONY OF THE SPHERES PRO
   VERSION 2.2 - STABLE LANGUAGE SYNC
   ========================================== */

/* ==========================================
   1. LANGUAGE SYSTEM
   ========================================== */

const LANGUAGE_STORAGE_KEY = "galisphere_lang";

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

/* ==========================================
   2. LANGUAGE STORAGE
   ========================================== */

function getSavedLanguage() {
    try {
        const saved = localStorage.getItem(
            LANGUAGE_STORAGE_KEY
        );

        return saved === "en" ? "en" : "sr";

    } catch (error) {
        console.warn("Language storage unavailable:", error);
        return "sr";
    }
}

let currentLang = getSavedLanguage();

function saveLanguage(language) {
    if (language !== "sr" && language !== "en") return;

    try {
        localStorage.setItem(
            LANGUAGE_STORAGE_KEY,
            language
        );
    } catch (error) {
        console.warn("Could not save language:", error);
    }
}

/* ==========================================
   3. DOM ELEMENTS
   ========================================== */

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
    throw new Error("Nedostaju obavezna dugmad.");
}

/* ==========================================
   4. GLOBAL SETTINGS
   ========================================== */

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
let remixTimer = 0;

let masterVolume = 0.35;

const activeVoices = new Map();

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
);

/* ==========================================
   5. CANVAS RESPONSIVENESS
   ========================================== */

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) return;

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

let resizeObserver = null;

if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(canvas);
} else {
    window.addEventListener("resize", resizeCanvas);
}

/* ==========================================
   6. STARS
   ========================================== */

const stars = Array.from({ length: 120 }, () => ({
    x: Math.random() * SIZE,
    y: Math.random() * SIZE,
    radius: Math.random() * 1.3 + 0.2,
    alpha: Math.random() * 0.65 + 0.2,
    phase: Math.random() * Math.PI * 2,
    twinkleSpeed: Math.random() * 0.8 + 0.2
}));

/* ==========================================
   7. PLANETS
   ========================================== */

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

/* ==========================================
   8. PLANET POSITION
   ========================================== */

function getPlanetPosition(planet) {
    return {
        x: Math.cos(planet.angle) * planet.distance,
        y: Math.sin(planet.angle) * planet.distance
    };
}


/* ==========================================
   9. AUDIO ENGINE
   ========================================== */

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

/* ==========================================
   10. ENABLE AUDIO
   ========================================== */

async function enableAudio() {
    try {
        initializeAudio();

        if (audioCtx.state === "closed") {
            throw new Error("Audio context je zatvoren.");
        }

        if (audioCtx.state !== "running") {
            await audioCtx.resume();
        }

        if (audioCtx.state !== "running") {
            throw new Error("Audio sistem nije pokrenut.");
        }

        audioEnabled = true;
        updateAudioButton();

    } catch (error) {
        console.error("Audio initialization error:", error);

        audioEnabled = false;
        updateAudioButton();
    }
}

/* ==========================================
   11. STOP INDIVIDUAL VOICE
   ========================================== */

function stopVoice(id, fadeTime = 0.08) {
    const voice = activeVoices.get(id);

    if (!voice || !audioCtx) return;

    activeVoices.delete(id);

    const now = audioCtx.currentTime;

    try {
        voice.gain.gain.cancelScheduledValues(now);

        voice.gain.gain.setTargetAtTime(
            0.0001,
            now,
            Math.max(0.005, fadeTime / 5)
        );

        voice.osc.stop(now + fadeTime);

    } catch (error) {
        console.warn("Voice stop warning:", error);
    }
}

/* ==========================================
   12. STOP ALL VOICES
   ========================================== */

function stopAllVoices() {
    if (!audioCtx) return;

    const voiceIds = Array.from(activeVoices.keys());

    voiceIds.forEach(id => stopVoice(id, 0.08));
}

/* ==========================================
   13. DISABLE AUDIO
   ========================================== */

function disableAudio() {
    audioEnabled = false;
    remixTimer = 0;

    stopAllVoices();

    updateAudioButton();
}

/* ==========================================
   14. AUDIO BUTTON
   ========================================== */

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

/* ==========================================
   15. MASTER VOLUME
   ========================================== */

function setMasterVolume(value) {
    const parsedValue = Number(value);

    if (!Number.isFinite(parsedValue)) return;

    masterVolume = Math.max(
        0,
        Math.min(1, parsedValue)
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

/* ==========================================
   16. POLYPHONY ENGINE
   ========================================== */

function playTone(
    freq,
    type = "sine",
    duration = 1.2,
    volume = 0.18
) {
    if (
        !audioEnabled ||
        !audioCtx ||
        !masterGain ||
        audioCtx.state !== "running"
    ) {
        return;
    }

    if (
        !Number.isFinite(freq) ||
        freq <= 0 ||
        !Number.isFinite(duration) ||
        duration <= 0
    ) {
        return;
    }

    if (activeVoices.size >= MAX_VOICES) {
        const oldestId = activeVoices.keys().next().value;

        if (oldestId !== undefined) {
            stopVoice(oldestId, 0.04);
        }
    }

    const now = audioCtx.currentTime;
    const id = ++voiceCounter;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    const safeVolume = Math.max(
        0.001,
        Math.min(0.3, volume)
    );

    const safeDuration = Math.max(
        0.05,
        Math.min(10, duration)
    );

    osc.type = type;

    osc.frequency.setValueAtTime(freq, now);

    filter.type = "lowpass";

    filter.frequency.setValueAtTime(
        Math.min(freq * 5, 5000),
        now
    );

    filter.Q.value = 0.7;

    const attack = 0.025;

    gain.gain.setValueAtTime(0.0001, now);

    gain.gain.exponentialRampToValueAtTime(
        safeVolume,
        now + attack
    );

    gain.gain.setValueAtTime(
        safeVolume,
        now + attack + 0.05
    );

    gain.gain.exponentialRampToValueAtTime(
        0.0001,
        now + safeDuration
    );

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(masterGain);

    const voice = { osc, gain, filter };

    activeVoices.set(id, voice);

    osc.onended = () => {
        if (activeVoices.get(id) === voice) {
            activeVoices.delete(id);
        }

        try {
            osc.disconnect();
            filter.disconnect();
            gain.disconnect();
        } catch (_) {}
    };

    osc.start(now);
    osc.stop(now + safeDuration + 0.05);
}

/* ==========================================
   17. REMIX MODE BUTTON
   ========================================== */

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

/* ==========================================
   18. TOGGLE REMIX
   ========================================== */

function toggleRemix() {
    remixMode = !remixMode;
    remixTimer = 0;

    updateRemixButton();

    if (remixMode && audioEnabled) {
        playTone(523.25, "triangle", 0.6, 0.16);
    }
}

remixBtn.addEventListener("click", toggleRemix);

/* ==========================================
   19. REMIX AUDIO GENERATOR
   ========================================== */

function updateRemix(deltaTime) {
    if (!remixMode || !audioEnabled) return;

    remixTimer += deltaTime;

    if (remixTimer >= 900) {
        remixTimer -= 900;

        if (Math.random() < 0.65) {
            const randomIndex = Math.floor(
                Math.random() * planets.length
            );

            const planet = planets[randomIndex];

            playTone(
                planet.freq * 0.5,
                "triangle",
                1.5,
                0.12
            );
        }
    }
}


/* ==========================================
   20. APPLY LANGUAGE
   ========================================== */

function applyLanguage() {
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

    canvas.setAttribute(
        "aria-label",
        currentLang === "sr"
            ? "Animirani Sunčev sistem. Klikni na planetu za ton."
            : "Animated solar system. Click a planet for a tone."
    );
}

/* ==========================================
   21. TOGGLE LANGUAGE
   ========================================== */

function toggleLanguage() {
    currentLang = currentLang === "sr" ? "en" : "sr";

    saveLanguage(currentLang);

    applyLanguage();
}

langBtn.addEventListener("click", toggleLanguage);

/* ==========================================
   22. CROSS-APPLICATION LANGUAGE SYNC
   ========================================== */

window.addEventListener("storage", event => {
    if (event.key !== LANGUAGE_STORAGE_KEY) {
        return;
    }

    if (event.newValue !== "sr" && event.newValue !== "en") {
        return;
    }

    currentLang = event.newValue;

    applyLanguage();
});

/* ==========================================
   23. POINTER POSITION
   ========================================== */

function getPointerPosition(event) {
    const rect = canvas.getBoundingClientRect();

    if (!rect.width || !rect.height) {
        return null;
    }

    return {
        x: (event.clientX - rect.left) * SIZE / rect.width,
        y: (event.clientY - rect.top) * SIZE / rect.height
    };
}

/* ==========================================
   24. PLANET INTERACTION
   ========================================== */

function handleCanvasInteraction(event) {
    if (
        event.pointerType === "mouse" &&
        event.button !== 0
    ) {
        return;
    }

    const pointer = getPointerPosition(event);

    if (!pointer) return;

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

        const hitRadius = Math.max(
            13,
            planet.radius + 9
        );

        if (
            distance <= hitRadius &&
            distance < closestDistance
        ) {
            closestPlanet = planet;
            closestDistance = distance;
        }
    }

    if (closestPlanet) {
        playTone(
            closestPlanet.freq,
            "sine",
            1.4,
            0.18
        );

        closestPlanet.pulse = 15;

        const localizedName =
            translations[currentLang].planets[
                closestPlanet.id
            ];

        canvas.setAttribute(
            "aria-label",
            localizedName
        );
    }
}

canvas.addEventListener(
    "pointerdown",
    handleCanvasInteraction
);

/* ==========================================
   25. KEYBOARD INTERACTION
   ========================================== */

canvas.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleRemix();
    }
});


/* ==========================================
   26. DRAW STARS
   ========================================== */

function drawStars(time) {
    for (const star of stars) {
        const twinkle = reducedMotion.matches
            ? 1
            : 0.7 + 0.3 * Math.sin(
                time * 0.001 * star.twinkleSpeed +
                star.phase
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
    }
}

/* ==========================================
   27. DRAW SUN
   ========================================== */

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

/* ==========================================
   28. DRAW ORBIT
   ========================================== */

function drawOrbit(planet) {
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
}

/* ==========================================
   29. DRAW SATURN RINGS
   ========================================== */

function drawSaturnRings(planet, x, y) {
    if (!planet.hasRings) return;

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

/* ==========================================
   30. DRAW PLANET
   ========================================== */

function drawPlanet(planet) {
    const position = getPlanetPosition(planet);

    const x = position.x;
    const y = position.y;

    drawOrbit(planet);

    drawSaturnRings(planet, x, y);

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

    const localizedName =
        translations[currentLang].planets[planet.id];

    ctx.font = "10px Inter, sans-serif";
    ctx.fillStyle = "rgba(190,200,225,0.9)";
    ctx.textBaseline = "middle";

    ctx.fillText(
        localizedName,
        x + planet.radius + 5,
        y
    );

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

/* ==========================================
   31. MAIN ANIMATION LOOP
   ========================================== */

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

    for (const planet of planets) {
        const motionFactor = reducedMotion.matches
            ? 0.25
            : remixMode ? 2.5 : 1;

        planet.angle +=
            planet.speed *
            motionFactor *
            frameScale;

        drawPlanet(planet);
    }

    updateRemix(deltaTime);

    ctx.restore();

    animationId = requestAnimationFrame(animate);
}

/* ==========================================
   32. START ANIMATION
   ========================================== */

function startAnimation() {
    if (animationId !== null || document.hidden) {
        return;
    }

    lastFrameTime = 0;

    animationId = requestAnimationFrame(animate);
}

/* ==========================================
   33. STOP ANIMATION
   ========================================== */

function stopAnimation() {
    if (animationId !== null) {
        cancelAnimationFrame(animationId);
        animationId = null;
    }

    lastFrameTime = 0;
}

/* ==========================================
   34. VISIBILITY MANAGEMENT
   ========================================== */

document.addEventListener(
    "visibilitychange",
    async () => {
        if (document.hidden) {
            stopAnimation();

            stopAllVoices();

            remixTimer = 0;

            if (audioCtx && audioCtx.state === "running") {
                try {
                    await audioCtx.suspend();
                } catch (error) {
                    console.warn(
                        "Audio suspend warning:",
                        error
                    );
                }
            }

            audioEnabled = false;

            updateAudioButton();

        } else {
            startAnimation();
        }
    }
);

/* ==========================================
   35. ACCESSIBILITY
   ========================================== */

function initializeAccessibility() {
    canvas.setAttribute("role", "img");

    canvas.setAttribute(
        "aria-label",
        currentLang === "sr"
            ? "Animirani Sunčev sistem. Klikni na planetu za ton."
            : "Animated solar system. Click a planet for a tone."
    );

    canvas.setAttribute("tabindex", "0");

    canvas.style.touchAction = "pan-y";
    canvas.style.display = "block";
    canvas.style.maxWidth = "100%";
    canvas.style.height = "auto";
}

/* ==========================================
   36. INITIALIZE BUTTONS
   ========================================== */

function initializeButtons() {
    updateAudioButton();
    updateRemixButton();

    langBtn.textContent =
        translations[currentLang].langButton;
}

/* ==========================================
   37. INITIALIZE APP
   ========================================== */

function initializeApp() {
    applyLanguage();

    initializeButtons();

    initializeAccessibility();

    resizeCanvas();

    if (!document.hidden) {
        startAnimation();
    }

    console.log(
        "Symphony of the Spheres PRO 2.2 initialized successfully."
    );
}

/* ==========================================
   38. PAGE CLEANUP
   ========================================== */

window.addEventListener("pagehide", () => {
    stopAnimation();
    stopAllVoices();

    if (audioCtx && audioCtx.state !== "closed") {
        audioCtx.close().catch(error => {
            console.warn("Audio cleanup warning:", error);
        });
    }

    if (resizeObserver) {
        resizeObserver.disconnect();
    }
});

/* ==========================================
   39. START APPLICATION
   ========================================== */

initializeApp();
