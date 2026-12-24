
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // HTML ELEMENTI
  // =====================================

  const $ = id => document.getElementById(id);

  const elements = {
    planetList: $("planetList"),
    welcomeView: $("welcomeView"),
    weatherView: $("weatherView"),

    planetName: $("planetName"),
    temperature: $("temperature"),
    atmosphere: $("atmosphere"),
    wind: $("wind"),
    planetType: $("planetType"),
    danger: $("danger"),
    reportText: $("reportText"),

    langToggle: $("langToggle"),
    refreshButton: $("refreshButton"),
    speakButton: $("speakButton"),
    stopButton: $("stopButton"),

    stars: $("stars"),
    planetAudio: $("planetAudio"),

    musicToggle: $("musicToggle"),
    musicVolume: $("musicVolume"),
    musicVolumeValue: $("musicVolumeValue"),
    musicHeading: $("musicHeading"),
    musicVolumeLabel: $("musicVolumeLabel"),
    audioStatus: $("audioStatus")
  };

  // PROVERA OBAVEZNIH ELEMENATA

  const requiredElements = [
    "planetList",
    "welcomeView",
    "weatherView",
    "planetName",
    "temperature",
    "atmosphere",
    "wind",
    "planetType",
    "danger",
    "reportText",
    "langToggle",
    "refreshButton",
    "speakButton",
    "stopButton",
    "stars",
    "planetAudio"
  ];

  for (const key of requiredElements) {
    if (!elements[key]) {
      console.error("Nedostaje HTML element:", key);
      return;
    }
  }

  // =====================================
  // JEZIK GALISPHERE PORTALA
  // =====================================

  function getSavedLanguage() {
    try {
      const saved = localStorage.getItem("galisphere_lang");

      return saved === "en" ? "en" : "sr";

    } catch (error) {
      console.warn("LocalStorage nije dostupan:", error);
      return "sr";
    }
  }

  function saveLanguage(lang) {
    try {
      localStorage.setItem("galisphere_lang", lang);
    } catch (error) {
      console.warn("Jezik nije moguće sačuvati:", error);
    }
  }

  let currentLang = getSavedLanguage();

  document.documentElement.lang = currentLang;

  // =====================================
  // STANJE APLIKACIJE
  // =====================================

  let activePlanet = null;
  let currentReport = "";

  let lastReportIndexes = {};

  let availableVoices = [];

  let currentAudioPlanet = null;

  let currentUtterance = null;

  let musicEnabled = true;
  let musicVolume = 0.25;

  // =====================================
  // AUDIO SISTEM
  // =====================================

  const planetAudio = elements.planetAudio;

  planetAudio.volume = musicVolume;
  planetAudio.loop = true;
  planetAudio.preload = "auto";

  // =====================================
  // AUDIO STATUS
  // =====================================

  function showAudioStatus(message) {
    if (!elements.audioStatus) return;

    elements.audioStatus.textContent = message;
    elements.audioStatus.hidden = false;
  }

  function hideAudioStatus() {
    if (!elements.audioStatus) return;

    elements.audioStatus.textContent = "";
    elements.audioStatus.hidden = true;
  }

  // =====================================
  // ZAUSTAVLJANJE MUZIKE
  // =====================================

  function stopPlanetMusic() {

    planetAudio.pause();

    planetAudio.currentTime = 0;

    currentAudioPlanet = null;
  }

  // =====================================
  // POKRETANJE MUZIKE
  // =====================================

  async function playPlanetMusic(planetKey) {

    const planet = planets[planetKey];

    if (!musicEnabled) {
      stopPlanetMusic();
      return;
    }

    if (!planet || !planet.audio) {
      stopPlanetMusic();
      return;
    }

    if (
      currentAudioPlanet === planetKey &&
      !planetAudio.paused
    ) {
      return;
    }

    stopPlanetMusic();

    currentAudioPlanet = planetKey;

    hideAudioStatus();

    planetAudio.src = planet.audio;

    planetAudio.load();

    try {

      await planetAudio.play();

      currentAudioPlanet = planetKey;

      hideAudioStatus();

    } catch (error) {

      console.warn("Audio nije pokrenut:", error);

      currentAudioPlanet = null;

      if (error.name === "NotAllowedError") {

        showAudioStatus(
          currentLang === "sr"
            ? "Pregledač je blokirao reprodukciju. Klikni na dugme za uključivanje muzike."
            : "The browser blocked playback. Click the music button to enable audio."
        );

      } else {

        showAudioStatus(
          currentLang === "sr"
            ? "Muzički fajl nije pronađen ili nije moguće reprodukovati: " + planet.audio
            : "Music file not found or cannot be played: " + planet.audio
        );
      }
    }
  }

  function changePlanetMusic(planetKey) {
    playPlanetMusic(planetKey);
  }

  // =====================================
  // AUDIO GREŠKE
  // =====================================

  planetAudio.addEventListener("error", () => {

    currentAudioPlanet = null;

    showAudioStatus(
      currentLang === "sr"
        ? "Greška: MP3 fajl nije dostupan. Proveri folder jingle i nazive fajlova."
        : "Error: MP3 file unavailable. Check the jingle folder and file names."
    );

  });

  // =====================================
  // KONTROLA MUZIKE
  // =====================================

  function updateMusicButton() {

    if (!elements.musicToggle) return;

    elements.musicToggle.setAttribute(
      "aria-pressed",
      String(musicEnabled)
    );

    elements.musicToggle.textContent =
      currentLang === "sr"
        ? musicEnabled
          ? "🎵 MUZIKA: UKLJUČENA"
          : "🔇 MUZIKA: ISKLJUČENA"
        : musicEnabled
          ? "🎵 MUSIC: ON"
          : "🔇 MUSIC: OFF";
  }

  function updateMusicVolume() {

    if (!elements.musicVolume) return;

    const value = Number(elements.musicVolume.value);

    musicVolume = Math.max(0, Math.min(100, value)) / 100;

    planetAudio.volume = currentUtterance
      ? musicVolume * 0.3
      : musicVolume;

    if (elements.musicVolumeValue) {
      elements.musicVolumeValue.textContent =
        value + "%";
    }

    if (value === 0) {
      planetAudio.volume = 0;
    }
  }

  function toggleMusic() {

    musicEnabled = !musicEnabled;

    updateMusicButton();

    if (!musicEnabled) {

      stopPlanetMusic();

      hideAudioStatus();

      return;
    }

    if (activePlanet) {
      playPlanetMusic(activePlanet);
    }
  }

  if (elements.musicToggle) {
    elements.musicToggle.addEventListener(
      "click",
      toggleMusic
    );
  }

  if (elements.musicVolume) {

    elements.musicVolume.addEventListener(
      "input",
      updateMusicVolume
    );
  }

  updateMusicButton();
  updateMusicVolume();


  // =====================================
  // PODACI O PLANETAMA
  // =====================================

  const planets = {

    merkur: {
      color: "#b5b5b5",
      panel: "rgba(70,70,70,.85)",
      glow: "rgba(200,200,200,.4)",
      audio: "jingle/mercury.mp3",

      data: {
        sr: {
          name: "MERKUR",
          temp: "+430 °C / -180 °C",
          atmosphere: "Egzosfera",
          wind: "Solarni vetar",
          type: "Terestrička",
          danger: "EKSTREMNA",
          reports: [
            "Pažnja! Na sunčanoj strani Merkura temperature su ekstremno visoke, dok je noćna strana ledena. Ponesite i jaknu i solarni štit!",
            "Solarna pećnica radi na maksimumu! Idealna prilika da spremite ručak na prozoru svemirskog broda.",
            "Danas je idealan dan za sunčanje. Samo nemojte zaboraviti da temperatura može da uništi vaš skafander!"
          ]
        },

        en: {
          name: "MERCURY",
          temp: "+430 °C / -180 °C",
          atmosphere: "Exosphere",
          wind: "Solar wind",
          type: "Terrestrial",
          danger: "EXTREME",
          reports: [
            "Attention! Mercury's dayside is extremely hot, while the nightside is freezing. Bring both a jacket and a solar shield!",
            "The solar oven is running at maximum! Perfect for cooking lunch outside your spaceship.",
            "Today is perfect for sunbathing. Just remember that the heat could destroy your spacesuit!"
          ]
        }
      }
    },

    venera: {
      color: "#f6ad55",
      panel: "rgba(70,30,10,.88)",
      glow: "rgba(246,173,85,.5)",
      audio: "jingle/venus.mp3",

      data: {
        sr: {
          name: "VENERA",
          temp: "+460 °C",
          atmosphere: "CO₂, sumporna kiselina",
          wind: "Do 360 km/h",
          type: "Terestrička",
          danger: "SMRTONOSNA",
          reports: [
            "Danas na Veneri imamo prelepu kišu od sumporne kiseline i prijatnih 460 stepeni. Idealno vreme za roštilj bez roštilja!",
            "Atmosferski pritisak je oko 92 puta veći nego na Zemlji. Bez posebnog oklopa nemate nikakve šanse!",
            "Oblaci sumporne kiseline prekrivaju nebo. Ponesite kišobran koji ne može ništa da rastvori!"
          ]
        },

        en: {
          name: "VENUS",
          temp: "+460 °C",
          atmosphere: "CO₂, sulfuric acid",
          wind: "Up to 360 km/h",
          type: "Terrestrial",
          danger: "DEADLY",
          reports: [
            "Beautiful sulfuric acid rain and a pleasant 460 degrees today. Perfect weather for a barbecue without a barbecue!",
            "Atmospheric pressure is about 92 times Earth's. Without special protection, you have no chance!",
            "Sulfuric acid clouds cover the sky. Bring an umbrella that nothing can dissolve!"
          ]
        }
      }
    },

    zemlja: {
      color: "#63b3ed",
      panel: "rgba(15,60,90,.85)",
      glow: "rgba(99,179,237,.5)",
      audio: "jingle/earth.mp3",

      data: {
        sr: {
          name: "ZEMLJA",
          temp: "+15 °C",
          atmosphere: "Azot i kiseonik",
          wind: "15 km/h",
          type: "Terestrička",
          danger: "NISKA",
          reports: [
            "Uslovi na Zemlji su izuzetno dosadni. Nema vanzemaljskih najezda. Preporučuje se šetnja bez skafandera!",
            "Upozorenje: Saobraćajna gužva na autoputu. Nema opasnosti od topljenja čelika, samo od stresa na poslu.",
            "Danas pada obična vodena kiša. Katastrofa za sve ljubitelje radioaktivnih oluja!"
          ]
        },

        en: {
          name: "EARTH",
          temp: "+15 °C",
          atmosphere: "Nitrogen and oxygen",
          wind: "15 km/h",
          type: "Terrestrial",
          danger: "LOW",
          reports: [
            "Earth's conditions are extremely boring. No alien invasions. A walk without a spacesuit is recommended!",
            "Warning: Traffic jams on the highway. No melting steel, just workplace stress.",
            "Ordinary water rain today. A disaster for fans of radioactive storms!"
          ]
        }
      }
    },

    mars: {
      color: "#fc8181",
      panel: "rgba(80,25,10,.85)",
      glow: "rgba(252,129,129,.5)",
      audio: "jingle/mars.mp3",

      data: {
        sr: {
          name: "MARS",
          temp: "-60 °C",
          atmosphere: "CO₂ (95%)",
          wind: "Do 90 km/h",
          type: "Terestrička",
          danger: "VISOKA",
          reports: [
            "Crvena prašina se već zavukla svima u zube. Očekujemo masivnu peščanu oluju uz topli čaj od rđe!",
            "Roveri javljaju da je prašina prekrila skoro sve. Ponesite četkicu za zube sa dijamantskim vlaknima!",
            "Noćas se očekuje pad temperature na -80 °C. Savršeno vreme za zamrzavanje suza!"
          ]
        },

        en: {
          name: "MARS",
          temp: "-60 °C",
          atmosphere: "CO₂ (95%)",
          wind: "Up to 90 km/h",
          type: "Terrestrial",
          danger: "HIGH",
          reports: [
            "Red dust has gotten into everyone's teeth. Expect a massive dust storm and warm rust tea!",
            "Rovers report that dust has covered almost everything. Bring a diamond-bristled toothbrush!",
            "Tonight temperatures may drop to -80 °C. Perfect weather for freezing tears!"
          ]
        }
      }
    },

    jupiter: {
      color: "#d6bcfa",
      panel: "rgba(60,40,20,.88)",
      glow: "rgba(214,188,250,.5)",
      audio: "jingle/jupiter.mp3",

      data: {
        sr: {
          name: "JUPITER",
          temp: "-110 °C",
          atmosphere: "Vodonik i helijum",
          wind: "Do 650 km/h",
          type: "Gasoviti džin",
          danger: "EKSTREMNA",
          reports: [
            "Velika crvena mrlja pravi žurku vekovima. Ako izađete napolje, pritisak će vas brzo podsetiti ko je gazda!",
            "Munje iz ogromnih oluja osvetljavaju nebo. Sklonište je teško pronaći na planeti bez čvrstog tla!",
            "Dobrodošli u najveći vremenski haos Sunčevog sistema!"
          ]
        },

        en: {
          name: "JUPITER",
          temp: "-110 °C",
          atmosphere: "Hydrogen and helium",
          wind: "Up to 650 km/h",
          type: "Gas giant",
          danger: "EXTREME",
          reports: [
            "The Great Red Spot has been partying for centuries. Step outside and the pressure will remind you who's boss!",
            "Lightning from giant storms lights up the sky. Shelter is hard to find on a planet without solid ground!",
            "Welcome to the biggest weather chaos in the Solar System!"
          ]
        }
      }
    },

    saturn: {
      color: "#ed8936",
      panel: "rgba(45,38,30,.88)",
      glow: "rgba(237,137,54,.5)",
      audio: "jingle/saturn.mp3",

      data: {
        sr: {
          name: "SATURN",
          temp: "-140 °C",
          atmosphere: "Vodonik i helijum",
          wind: "Do 1.800 km/h",
          type: "Gasoviti džin",
          danger: "EKSTREMNA",
          reports: [
            "Saturnovi prstenovi izgledaju spektakularno. Samo nemojte pokušavati da parkirate svemirski brod između njih!",
            "Vetar od 1.800 km/h će vam frizuru staviti u nulti položaj!",
            "Uživajte u ledenim prstenovima dok vam se čaj u šolji pretvara u blok leda!"
          ]
        },

        en: {
          name: "SATURN",
          temp: "-140 °C",
          atmosphere: "Hydrogen and helium",
          wind: "Up to 1,800 km/h",
          type: "Gas giant",
          danger: "EXTREME",
          reports: [
            "Saturn's rings look spectacular. Just don't try parking your spaceship between them!",
            "Winds of 1,800 km/h will permanently ruin your hairstyle!",
            "Enjoy the icy rings while your tea freezes into a block of ice!"
          ]
        }
      }
    },

    uran: {
      color: "#38b2ac",
      panel: "rgba(10,50,55,.88)",
      glow: "rgba(56,178,172,.5)",
      audio: "jingle/uranus.mp3",

      data: {
        sr: {
          name: "URAN",
          temp: "-195 °C",
          atmosphere: "Vodonik, helijum, metan",
          wind: "Do 900 km/h",
          type: "Ledeni džin",
          danger: "EKSTREMNA",
          reports: [
            "Uran se rotira na boku kao pijani robot. Astronomi kažu da je ovo najneobičniji ples u Sunčevom sistemu!",
            "Polovi mogu imati 42 godine neprekidnog dana ili noći. Savršeno za ekstremno dug zimski san!",
            "Metan u atmosferi upotpunjuje neobičnu plavu boju planete!"
          ]
        },

        en: {
          name: "URANUS",
          temp: "-195 °C",
          atmosphere: "Hydrogen, helium, methane",
          wind: "Up to 900 km/h",
          type: "Ice giant",
          danger: "EXTREME",
          reports: [
            "Uranus rotates on its side like a drunk robot. Astronomers call it the strangest dance in the Solar System!",
            "The poles can experience 42 years of continuous daylight or darkness. Perfect for a very long winter nap!",
            "Methane in the atmosphere creates the planet's unusual blue color!"
          ]
        }
      }
    },

    neptun: {
      color: "#90cdf4",
      panel: "rgba(20,40,70,.88)",
      glow: "rgba(144,205,244,.5)",
      audio: "jingle/neptune.mp3",

      data: {
        sr: {
          name: "NEPTUN",
          temp: "-214 °C",
          atmosphere: "Vodonik, helijum, metan",
          wind: "Do 2.100 km/h",
          type: "Ledeni džin",
          danger: "EKSTREMNA",
          reports: [
            "Najbrži vetrovi u Sunčevom sistemu jure preko plave planete. Vežite se za sedište!",
            "Neptun je toliko daleko od Sunca da jedna njegova godina traje oko 165 zemaljskih godina!",
            "Danas očekujemo ledenu oluju. Ponesite tri sloja termalnog veša!"
          ]
        },

        en: {
          name: "NEPTUNE",
          temp: "-214 °C",
          atmosphere: "Hydrogen, helium, methane",
          wind: "Up to 2,100 km/h",
          type: "Ice giant",
          danger: "EXTREME",
          reports: [
            "The fastest winds in the Solar System race across this blue planet. Fasten your seatbelt!",
            "Neptune is so far from the Sun that one year lasts about 165 Earth years!",
            "An icy storm is expected today. Bring three layers of thermal underwear!"
          ]
        }
      }
    }

  };


  // =====================================
  // NAZIVI PLANETA
  // =====================================

  const planetNames = {

    sr: {
      merkur: "MERKUR",
      venera: "VENERA",
      zemlja: "ZEMLJA",
      mars: "MARS",
      jupiter: "JUPITER",
      saturn: "SATURN",
      uran: "URAN",
      neptun: "NEPTUN"
    },

    en: {
      merkur: "MERCURY",
      venera: "VENUS",
      zemlja: "EARTH",
      mars: "MARS",
      jupiter: "JUPITER",
      saturn: "SATURN",
      uran: "URANUS",
      neptun: "NEPTUNE"
    }
  };

  // =====================================
  // PREVODI INTERFEJSA
  // =====================================

  const translations = {

    sr: {
      heading: "IZABERI PLANETU",
      welcomeText: "Izaberi planetu i proveri da li ti treba skafander, krema za sunčanje ili svemirski brod.",
      footer: "↓ IZABERI PLANETU DA ZAPOČNEŠ MISIJU ↓",
      atmosphere: "ATMOSFERA",
      wind: "BRZINA VETRA",
      type: "TIP PLANETE",
      danger: "OPASNOST",
      report: "📡 VESTI SA TERENA",
      refresh: "🎲 NOVA LUDA VEST",
      speak: "🔊 POKRENI GLAS VODITELJA",
      stop: "⏹ ZAUSTAVI",
      lang: "🌐 EN",
      musicHeading: "AUDIO SISTEM",
      musicVolume: "JAČINA MUZIKE"
    },

    en: {
      heading: "CHOOSE A PLANET",
      welcomeText: "Choose a planet and discover whether you need a spacesuit, sunscreen or a spaceship.",
      footer: "↓ CHOOSE A PLANET TO START YOUR MISSION ↓",
      atmosphere: "ATMOSPHERE",
      wind: "WIND SPEED",
      type: "PLANET TYPE",
      danger: "DANGER",
      report: "📡 FIELD REPORT",
      refresh: "🎲 NEW CRAZY REPORT",
      speak: "🔊 START HOST VOICE",
      stop: "⏹ STOP",
      lang: "🌐 SR",
      musicHeading: "AUDIO SYSTEM",
      musicVolume: "MUSIC VOLUME"
    }

  };

  // =====================================
  // PREVOD MENIJA PLANETA
  // =====================================

  function updatePlanetMenuLanguage() {

    elements.planetList
      .querySelectorAll(".planet-button")
      .forEach(button => {

        const key = button.dataset.planet;

        const name = button.querySelector(
          "span:last-child"
        );

        if (name && planetNames[currentLang][key]) {
          name.textContent = planetNames[currentLang][key];
        }

      });
  }

  // =====================================
  // WELCOME NASLOV
  // =====================================

  function updateWelcomeTitle() {

    const title = $("welcomeTitle");

    if (!title) return;

    const highlight = title.querySelector("span");

    if (!highlight) return;

    const textNode = Array.from(
      title.childNodes
    ).find(node =>
      node.nodeType === Node.TEXT_NODE &&
      node.textContent.trim() !== ""
    );

    if (!textNode) return;

    if (currentLang === "sr") {

      textNode.textContent = "DOBRODOŠLI NA";

      highlight.textContent =
        "INTERGALAKTIČKI RADAR!";

    } else {

      textNode.textContent = "WELCOME TO";

      highlight.textContent =
        "THE INTERGALACTIC RADAR!";
    }
  }

  // =====================================
  // ZVEZDANO NEBO
  // =====================================

  function createStars() {

    elements.stars.replaceChildren();

    for (let i = 0; i < 100; i++) {

      const star = document.createElement("span");

      star.className = "star";

      star.style.left = Math.random() * 100 + "%";

      star.style.top = Math.random() * 100 + "%";

      star.style.opacity = Math.random();

      star.style.animationDelay =
        Math.random() * 4 + "s";

      elements.stars.appendChild(star);
    }
  }

  createStars();

  // =====================================
  // NASUMIČNE VESTI
  // =====================================

  function getRandomReport(planet, lang) {

    const reports = planets[planet].data[lang].reports;

    let index;

    do {

      index = Math.floor(
        Math.random() * reports.length
      );

    } while (
      reports.length > 1 &&
      index === lastReportIndexes[planet]
    );

    lastReportIndexes[planet] = index;

    return reports[index];
  }

  // =====================================
  // PROMENA VESTI
  // =====================================

  function refreshReport() {

    if (!activePlanet) return;

    currentReport = getRandomReport(
      activePlanet,
      currentLang
    );

    elements.reportText.textContent = currentReport;

    stopSpeech();
  }

  // =====================================
  // GOVOR VODITELJA
  // =====================================

  function loadVoices() {

    if (!("speechSynthesis" in window)) return;

    availableVoices =
      window.speechSynthesis.getVoices();
  }

  if ("speechSynthesis" in window) {

    loadVoices();

    window.speechSynthesis.addEventListener(
      "voiceschanged",
      loadVoices
    );
  }

  // =====================================
  // ZAUSTAVLJANJE GOVORA
  // =====================================

  function stopSpeech() {

    if ("speechSynthesis" in window) {

      window.speechSynthesis.cancel();
    }

    currentUtterance = null;

    planetAudio.volume = musicEnabled
      ? musicVolume
      : 0;
  }

  // =====================================
  // POKRETANJE GOVORA
  // =====================================

  function speakReport() {

    if (!currentReport) return;

    if (!("speechSynthesis" in window)) {

      showAudioStatus(
        currentLang === "sr"
          ? "Vaš pregledač ne podržava govornu sintezu."
          : "Your browser does not support speech synthesis."
      );

      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
      currentReport
    );

    currentUtterance = utterance;

    utterance.pitch = 0.8;
    utterance.rate = 1;
    utterance.volume = 1;

    utterance.lang =
      currentLang === "sr"
        ? "sr-RS"
        : "en-US";

    const voice = availableVoices.find(v =>

      currentLang === "sr"
        ? /^(sr|hr|bs)/i.test(v.lang)
        : /^en/i.test(v.lang)

    );

    if (voice) {
      utterance.voice = voice;
    }

    // SMANJENJE MUZIKE TOKOM GOVORA

    if (musicEnabled && !planetAudio.paused) {

      planetAudio.volume = musicVolume * 0.3;
    }

    // POVRATAK JAČINE NAKON GOVORA

    function restoreMusicVolume() {

      if (currentUtterance !== utterance) return;

      currentUtterance = null;

      planetAudio.volume = musicEnabled
        ? musicVolume
        : 0;
    }

    utterance.onend = restoreMusicVolume;

    utterance.onerror = restoreMusicVolume;

    window.speechSynthesis.speak(utterance);
  }

  // =====================================
  // PROMENA JEZIKA INTERFEJSA
  // =====================================

  function updateInterfaceLanguage() {

    const t = translations[currentLang];

    document.documentElement.lang = currentLang;

    $("planet-heading").textContent = t.heading;

    updatePlanetMenuLanguage();

    updateWelcomeTitle();

    $("welcomeText").textContent = t.welcomeText;

    $("welcomeFooter").textContent = t.footer;

    $("atmosphereLabel").textContent = t.atmosphere;

    $("windLabel").textContent = t.wind;

    $("distanceLabel").textContent = t.type;

    $("dangerLabel").textContent = t.danger;

    $("reportTitle").textContent = t.report;

    elements.refreshButton.textContent = t.refresh;

    elements.speakButton.textContent = t.speak;

    elements.stopButton.textContent = t.stop;

    elements.langToggle.textContent = t.lang;

    if (elements.musicHeading) {
      elements.musicHeading.textContent = t.musicHeading;
    }

    if (elements.musicVolumeLabel) {
      elements.musicVolumeLabel.textContent = t.musicVolume;
    }

    updateMusicButton();

    updateMusicVolume();

    // AŽURIRANJE AKTIVNE PLANETE

    if (activePlanet) {

      const data = planets[activePlanet].data[currentLang];

      elements.planetName.textContent = data.name;

      elements.temperature.textContent = data.temp;

      elements.atmosphere.textContent = data.atmosphere;

      elements.wind.textContent = data.wind;

      elements.planetType.textContent = data.type;

      elements.danger.textContent = data.danger;

      // ZADRŽAVANJE ISTOG INDEKSA VESTI

      const index = lastReportIndexes[activePlanet];

      if (index !== undefined) {

        currentReport = data.reports[index];

        elements.reportText.textContent = currentReport;
      }
    }
  }

  // =====================================
  // PROMENA JEZIKA
  // =====================================

  function toggleLanguage() {

    stopSpeech();

    currentLang =
      currentLang === "sr" ? "en" : "sr";

    saveLanguage(currentLang);

    updateInterfaceLanguage();
  }


  // =====================================
  // IZBOR PLANETE
  // =====================================

  function selectPlanet(key) {

    const planet = planets[key];

    if (!planet) {

      console.error("Planeta ne postoji:", key);

      return;
    }

    stopSpeech();

    activePlanet = key;

    const data = planet.data[currentLang];

    // =====================================
    // PROMENA POZADINE
    // =====================================

    document.body.classList.remove(
      "bg-merkur",
      "bg-venera",
      "bg-zemlja",
      "bg-mars",
      "bg-jupiter",
      "bg-saturn",
      "bg-uran",
      "bg-neptun"
    );

    document.body.classList.add("bg-" + key);

    // =====================================
    // PROMENA BOJA
    // =====================================

    document.documentElement.style.setProperty(
      "--accent",
      planet.color
    );

    document.documentElement.style.setProperty(
      "--panel",
      planet.panel
    );

    document.documentElement.style.setProperty(
      "--glow",
      planet.glow
    );

    // =====================================
    // OZNAČAVANJE IZABRANE PLANETE
    // =====================================

    elements.planetList
      .querySelectorAll(".planet-button")
      .forEach(button => {

        const selected =
          button.dataset.planet === key;

        button.classList.toggle(
          "selected",
          selected
        );

        button.setAttribute(
          "aria-pressed",
          String(selected)
        );
      });

    // =====================================
    // PRIKAZ VREMENSKE PROGNOZE
    // =====================================

    elements.welcomeView.hidden = true;

    elements.weatherView.hidden = false;

    elements.planetName.textContent = data.name;

    elements.temperature.textContent = data.temp;

    elements.atmosphere.textContent = data.atmosphere;

    elements.wind.textContent = data.wind;

    elements.planetType.textContent = data.type;

    elements.danger.textContent = data.danger;

    // =====================================
    // NOVA VEST
    // =====================================

    refreshReport();

    // =====================================
    // MUZIKA PLANETE
    // =====================================

    changePlanetMusic(key);

    console.log("Izabrana planeta:", key);
  }

  // =====================================
  // KLIK NA PLANETU
  // =====================================

  elements.planetList.addEventListener(
    "click",
    event => {

      const button = event.target.closest(
        ".planet-button"
      );

      if (
        !button ||
        !elements.planetList.contains(button)
      ) {
        return;
      }

      const planetKey = button.dataset.planet;

      selectPlanet(planetKey);
    }
  );

  // =====================================
  // DUGME ZA PROMENU JEZIKA
  // =====================================

  elements.langToggle.addEventListener(
    "click",
    toggleLanguage
  );

  // =====================================
  // DUGME ZA NOVU VEST
  // =====================================

  elements.refreshButton.addEventListener(
    "click",
    refreshReport
  );

  // =====================================
  // DUGME ZA GOVOR
  // =====================================

  elements.speakButton.addEventListener(
    "click",
    speakReport
  );

  // =====================================
  // DUGME ZA ZAUSTAVLJANJE
  // =====================================

  elements.stopButton.addEventListener(
    "click",
    stopSpeech
  );

  // =====================================
  // PROMENA TABA
  // =====================================

  document.addEventListener(
    "visibilitychange",
    () => {

      if (document.hidden) {

        stopSpeech();
      }
    }
  );

  // =====================================
  // INICIJALIZACIJA MUZIKE
  // =====================================

  if (elements.musicVolume) {

    elements.musicVolume.value = 25;
  }

  musicVolume = 0.25;

  musicEnabled = true;

  updateMusicButton();

  updateMusicVolume();

  // =====================================
  // POČETNO STANJE
  // =====================================

  elements.weatherView.hidden = true;

  elements.welcomeView.hidden = false;

  document.body.classList.remove(
    "bg-merkur",
    "bg-venera",
    "bg-zemlja",
    "bg-mars",
    "bg-jupiter",
    "bg-saturn",
    "bg-uran",
    "bg-neptun"
  );

  // =====================================
  // PRIMENA JEZIKA SA GALISPHERE PORTALA
  // =====================================

  updateInterfaceLanguage();

  // =====================================
  // ZAVRŠNA PORUKA
  // =====================================

  console.log(
    "ALIEN WEATHER REPORT - SISTEM USPEŠNO POKRENUT!"
  );

  console.log(
    "Aktivni jezik:",
    currentLang
  );

});



