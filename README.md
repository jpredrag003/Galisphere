# Galisphere

**Galisphere** je interaktivni veb portal koji objedinjuje četiri svemirske aplikacije napisane u čistom HTML5, CSS3 i Vanilla JavaScript-u (bez build alata ili frontend okvira): simulaciju Sunčevog sistema, igru gravitacionih manevara, satirični generator planetarne vremenske prognoze i audio-vizuelni planetarni sintisajzer. Ceo ekosistem je dvojezičan (srpski i engleski) i deli jedinstvenu postavku jezika preko `localStorage` ključa `galisphere_lang`.

## Pregled modula

| Modul | Putanja | Tehnologije i mehanizmi | Ključne funkcionalnosti |
| :--- | :--- | :--- | :--- |
| **Galisphere Portal** | `index.html` | HTML5, CSS3, JS, MathJax v3, Google Fonts | Centralna početna stranica sa karticama projekata, globalnim prebacivanjem jezika (`window.GalisphereLanguage`), sinhronizacijom između tabova i prikazom formula. |
| **Sunčev sistem (v2.0.0)** | `solar-system/` | Canvas 2D, Pointer Events, Keplerova jednačina | Simulacija 8 planeta, glavnog asteroidnog pojasa (300 asteroida) i komete Hale-Bopp; dve skale (`visual` i proporcionalna `au`), kontrola brzine (`0.1x–10.0x`), zumiranje (`40%–400%`), pan/pinch, praćenje izabrane planete i info kartica. |
| **Gravitational Slingshot** | `gravitational-slingshot/` | Canvas 2D (1000 × 650), Web Audio API | Fizikalna igra u 10 nivoa sa proračunom gravitacije Sunca i planeta u realnom vremenu, predviđanjem putanje (700 koraka), jednokratnim impulsom motora, smrtonosnim/bezbednim asteroidnim pojasom i proceduralnim zvučnim efektima. |
| **Alien Weather Report** | `alien-weather-report/` | HTML5, CSS3, Web Speech API, `<audio>` | Satirični generator vremenskih izveštaja za svih 8 planeta (po 3 vesti po jeziku i planeti), dinamička promena teme po planeti, sinteza govora (`sr-RS` / `en-US`) uz automatsko utišavanje pozadinske muzike na 30% tokom čitanja. |
| **Symphony of the Spheres (PRO v2.2)** | `planet-symphony/` | Canvas 2D (480 × 480), Web Audio API | Polifoni sintisajzer (do 8 simultanih glasova) sa `DynamicsCompressor` i low-pass filterom; klik na planetu reprodukuje njen ton, dok klik na Sunce pokreće Remix Mode (2.5× brže orbite kada nije aktivna postavka `prefers-reduced-motion` i generativni ambijentalni tonovi). |

## Struktura projekta

Repozitorijum koristi ravnu strukturu statičkih fajlova bez paketa ili zavisnosti za kompajliranje:

- `index.html` — glavni ulazni portal sa ugrađenim CSS-om i JavaScript-om (`https://galisphere.space/`).
- `solar-system/` — `index.html`, `script.js`, `style.css`.
- `gravitational-slingshot/` — `index.html`, `script.js`, `style.css`.
- `alien-weather-report/` — `index.html`, `script.js`, `style.css`.
- `planet-symphony/` — `index.html`, `script.js`, `style.css`.

## Lokalno pokretanje

Pošto aplikacija ne koristi Node.js build proces, dovoljno je otvoriti `index.html` u pregledaču ili pokrenuti lokalni statički HTTP server (preporučeno zbog doslednog rada `localStorage` sinhronizacije i učitavanja audio fajlova):

```bash
python -m http.server 8000
```

Zatim otvorite `http://localhost:8000` u modernom veb pregledaču. Za učitavanje Google Fonts tipografije (`Orbitron` i `Share Tech Mono` na portalu, odnosno `Orbitron` i `Rajdhani` u modulu `alien-weather-report`) i MathJax v3 biblioteke potrebna je internet konekcija, dok osnovna logika svih modula radi potpuno na klijentskoj strani.

## Kontrole i interakcija

### Sunčev sistem (`solar-system/`)

Simulacijom se upravlja mišem, dodirom (pan i pinch-to-zoom) i prečicama na tastaturi:

| Prečica | Akcija |
| :--- | :--- |
| `Space` | Pauza / nastavak simulacije |
| `+` / `-` | Uvećavanje / umanjivanje prikaza |
| `←` / `→` | Smanjenje / povećanje brzine za `0.5x` |
| `R` | Reset kamere i zuma na `100%` |
| `O` | Prikaz / sakrivanje orbita |
| `T` | Prikaz / sakrivanje tragova kretanja |
| `L` | Prikaz / sakrivanje oznaka planeta |
| `Esc` | Zatvaranje menija kontrola na mobilnim uređajima |

### Gravitational Slingshot (`gravitational-slingshot/`)

Ciljanje se vrši povlačenjem mišem ili prstom od Zemlje (do maksimalne snage `MAX_AIM_POWER = 5.5`), dok se na tastaturi koriste strelice za podešavanje ugla, `Enter` za lansiranje, `Space` (ili klik na platno tokom leta) za jednokratni impuls motora (`BOOST_POWER = 1.8`), `R` za restart nivoa i `N` za prelazak na sledeći nivo nakon uspeha.

### Symphony of the Spheres (`planet-symphony/`)

Pre početka reprodukcije potrebno je aktivirati audio sistem klikom na dugme **Uključi Audio sistem**. Klik na bilo koju planetu emituje njen sinusni ton (`1.4 s`), a klik na Sunce (ili `Enter`/`Space` na fokusiranom platnu) uključuje ili isključuje Remix Mode.

| Planeta | Frekvencija (Hz) |
| :--- | :--- |
| Merkur | `293.66` |
| Venera | `329.63` |
| Zemlja | `392.00` |
| Mars | `440.00` |
| Jupiter | `220.00` |
| Saturn | `246.94` |
| Uran | `349.23` |
| Neptun | `196.00` |

## Pristupačnost i internacionalizacija

Svi moduli implementiraju podršku za tastaturnu navigaciju (`:focus-visible`, `aria-label`, `aria-pressed`, `aria-live`), prilagodljivi tamni dizajn za desktop, tablet i mobilne ekrane, kao i CSS podršku za sistemsku postavku `prefers-reduced-motion` (smanjenje tranzicija i animacija). U JavaScript logici, `planet-symphony/` dodatno uvažava `prefers-reduced-motion` tako što isključuje treperenje zvezda i pulsiranje Sunca i usporava orbite na `0.25×`, dok Canvas petlje u `solar-system/` i `gravitational-slingshot/` ne proveravaju ovu postavku.

Jezik se čuva u `localStorage` pod ključem `galisphere_lang` (`"sr"` ili `"en"`). Na glavnom portalu dostupan je deljeni API `window.GalisphereLanguage` sa metodama `get()`, `set(lang)` i `toggle()`, dok `index.html` i `planet-symphony/` automatski sinhronizuju promenu jezika između otvorenih tabova putem `storage` događaja.

## Tehničke napomene i nedostajući resursi

Na osnovu pregleda izvornog koda, sledeći eksterni fajlovi i detalji zahtevaju pažnju pri postavljanju na server:

- **Slike portala (`index.html`)**: kod referencira `favicon.png` i `og-banner.jpg` u korenskom direktorijumu, ali oni nisu deo ovog skupa kodova.
- **Audio fajlovi (`alien-weather-report/`)**: modul očekuje MP3 džinglove u folderu `alien-weather-report/jingle/` (`mercury.mp3`, `venus.mp3`, `earth.mp3`, `mars.mp3`, `jupiter.mp3`, `saturn.mp3`, `uranus.mp3`, `neptune.mp3`). Ukoliko fajlovi nedostaju ili pregledač blokira automatsku reprodukciju, prikazuje se statusna poruka u `#audioStatus`.
- **Neusaglašenost u `alien-weather-report/index.html`**: dugme `#musicMute` postoji u HTML-u, ali nema registrovan event listener u `script.js`; takođe nedostaje otvarajući `<div class="music-controls-row">` pre kontrola muzike (iako postoji odgovarajući zatvarajući `</div>` i CSS pravilo u `style.css`).
- **Detekcija jezika u `alien-weather-report/script.js`**: inline skripta u `<head>` detektuje jezik pregledača u `window.currentLang`, ali funkcija `getSavedLanguage()` u `script.js` čita isključivo `localStorage` i podrazumevano vraća `"sr"`.
- **Opciona kontrola jačine u `planet-symphony/script.js`**: skripta podržava `<input id="volumeControl">`, ali taj element nije uvršten u `planet-symphony/index.html` (koristi se podrazumevana vrednost `masterVolume = 0.35`).

## Licenca i autorska prava

© 2026 Space Command Labs. Sva prava zadržana.
