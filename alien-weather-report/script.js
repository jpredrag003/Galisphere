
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

    stars: $("stars")
  };

  for (const [key, element] of Object.entries(elements)) {
    if (!element) {
      console.error("Nedostaje HTML element:", key);
      return;
    }
  }

  // =====================================
  // STANJE APLIKACIJE
  // =====================================

  let currentLang = "sr";
  let activePlanet = null;
  let currentReport = "";
  let lastReportIndex = -1;

  // =====================================
  // AUDIO SISTEM
  // =====================================

  const planetAudio = new Audio();

  planetAudio.volume = 0.25;
  planetAudio.loop = true;
  planetAudio.preload = "auto";

  let currentAudioPlanet = null;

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
  // PREVODI INTERFEJSA
  // =====================================

  const translations = {
    sr: {
      heading: "IZABERI PLANETU",
      welcomeTitle: "DOBRODOŠLI NA INTERGALAKTIČKI RADAR!",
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
      lang: "🌐 EN"
    },

    en: {
      heading: "CHOOSE A PLANET",
      welcomeTitle: "WELCOME TO THE INTERGALACTIC RADAR!",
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
      lang: "🌐 SR"
    }
  };

  // =====================================
  // ZVEZDANO NEBO
  // =====================================

  for (let i = 0; i < 100; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.opacity = Math.random();
    star.style.animationDelay = Math.random() * 4 + "s";

    elements.stars.appendChild(star);
  }

  // =====================================
  // NASUMIČNE VESTI
  // =====================================

  function getRandomReport(planet, lang) {
    const reports = planets[planet].data[lang].reports;

    let index;

    do {
      index = Math.floor(Math.random() * reports.length);
    } while (
      reports.length > 1 &&
      index === lastReportIndex
    );

    lastReportIndex = index;

    return reports[index];
  }

  // =====================================
  // AUTOMATSKA MUZIKA
  // =====================================

  function stopPlanetMusic() {
    planetAudio.pause();
    planetAudio.currentTime = 0;
    currentAudioPlanet = null;
  }

  function playPlanetMusic(planetKey) {
    const planet = planets[planetKey];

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
    planetAudio.src = planet.audio;
    planetAudio.load();

    planetAudio.play().catch(error => {
      console.error(
        "Ne mogu da pokrenem jingle:",
        planet.audio,
        error
      );

      currentAudioPlanet = null;
    });
  }

  function changePlanetMusic(planetKey) {
    playPlanetMusic(planetKey);
  }

  planetAudio.addEventListener("error", () => {
    console.error(
      "GREŠKA: Proveri MP3 fajl:",
      planetAudio.src,
      planetAudio.error
    );
  });

  // =====================================
  // GOVOR VODITELJA
  // =====================================

  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    if (!planetAudio.paused) {
      planetAudio.volume = 0.25;
    }
  }

  function speakReport() {
    if (!currentReport) return;

    if (!("speechSynthesis" in window)) {
      console.warn(
        "Pregledač ne podržava govornu sintezu."
      );
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(
      currentReport
    );

    utterance.pitch = 0.8;
    utterance.rate = 1;
    utterance.volume = 1;

    utterance.lang =
      currentLang === "sr" ? "sr-RS" : "en-US";

    const voices = window.speechSynthesis.getVoices();

    const voice = voices.find(v =>
      currentLang === "sr"
        ? /^(sr|hr|bs)/i.test(v.lang)
        : /^en/i.test(v.lang)
    );

    if (voice) {
      utterance.voice = voice;
    }

    if (!planetAudio.paused) {
      planetAudio.volume = 0.08;
    }

    utterance.onend = () => {
      if (!planetAudio.paused) {
        planetAudio.volume = 0.25;
      }
    };

    utterance.onerror = () => {
      if (!planetAudio.paused) {
        planetAudio.volume = 0.25;
      }
    };

    window.speechSynthesis.speak(utterance);
  }

  // =====================================
  // NOVA VEST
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
  // IZBOR PLANETE
  // =====================================

  function selectPlanet(key) {
    const planet = planets[key];

    if (!planet) return;

    stopSpeech();

    activePlanet = key;
    lastReportIndex = -1;

    const data = planet.data[currentLang];

    // PROMENA CSS POZADINE PLANETE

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

    // PROMENA BOJA INTERFEJSA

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

    // OZNAČAVANJE IZABRANE PLANETE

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

    // PRIKAZ VREMENSKOG IZVEŠTAJA

    elements.welcomeView.hidden = true;
    elements.weatherView.hidden = false;

    elements.planetName.textContent = data.name;
    elements.temperature.textContent = data.temp;
    elements.atmosphere.textContent = data.atmosphere;
    elements.wind.textContent = data.wind;
    elements.planetType.textContent = data.type;
    elements.danger.textContent = data.danger;

    refreshReport();

    // POKRETANJE MUZIKE

    changePlanetMusic(key);
  }

  // =====================================
  // PROMENA JEZIKA
  // =====================================

  function toggleLanguage() {
    currentLang =
      currentLang === "sr" ? "en" : "sr";

    const t = translations[currentLang];

    $("planet-heading").textContent = t.heading;
    $("welcomeTitle").textContent = t.welcomeTitle;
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

    if (activePlanet) {
      selectPlanet(activePlanet);
    }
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

      if (!button) return;

      const planetKey = button.dataset.planet;

      selectPlanet(planetKey);
    }
  );

  // =====================================
  // DOGAĐAJI NA DUGMADIMA
  // =====================================

  elements.langToggle.addEventListener(
    "click",
    toggleLanguage
  );

  elements.refreshButton.addEventListener(
    "click",
    refreshReport
  );

  elements.speakButton.addEventListener(
    "click",
    speakReport
  );

  elements.stopButton.addEventListener(
    "click",
    stopSpeech
  );

  // =====================================
  // PROMENA TABA / VIDŽETA
  // =====================================

  
  // =====================================
  // MUZIKA NASTAVLJA DA SVIRA U POZADINI
  // =====================================

  document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

      // Zaustavi samo glas voditelja
      stopSpeech();

      // NE ZAUSTAVLJAJ MUZIKU!
      // NE RESTARTUJ AUDIO!

    }

  });

  // Dodatna zaštita od slučajnog resetovanja
  window.addEventListener("pagehide", () => {
    // Ne diramo planetAudio
  });

  window.addEventListener("pageshow", () => {
    // Ne pokrećemo ponovo muziku
    // Ona nastavlja da svira gde je stala
  });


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

  console.log(
    "ALIEN WEATHER REPORT - SISTEM USPEŠNO POKRENUT!"
  );

});
