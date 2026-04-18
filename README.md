# 🎮 Block Quest 3D

Roblox-style 3D platformer hra pro děti (~10 let), postavená na **Three.js**. Čistě statická (HTML + CSS + JS), zero build step – nasaditelná přímo na Netlify.

## ✨ Funkce

- **5 tematických levelů** – Zelený Svět, Ledový Labyrint, Lávový Svět, Neonové Město, Finální Výzva
- **3D blocky avatar** ve stylu Roblox s animacemi chůze a skoku
- **Fyzika** – gravitace, coyote time, jump buffering, AABB kolize
- **Typy platforem** – statické, pohyblivé, rozpadající se, odrazové, kluzké
- **Překážky** – rotující bary (spinnery) s kolizí
- **Drahokamy** ke sbírání + combo systém
- **Checkpointy** a portál na konci levelu
- **Particle efekty** při sbírání a smrti
- **Zvukové efekty** – syntetizované přes Web Audio API (žádné externí soubory)
- **Dotykové ovládání** – virtuální joystick + tlačítko skoku (iPad / tablet / mobil)
- **Klávesnice + myš** – WASD/šipky + mezerník + tažení kamerou
- **Ukládání progressu** v localStorage (odemčené levely, skóre, hvězdičky)
- **Responzivní design** – mobil, tablet, iPad, desktop

## 🎯 Ovládání

| Platforma | Pohyb | Skok | Kamera |
|-----------|-------|------|--------|
| Desktop | WASD / šipky | Mezerník | Tažení myší |
| Tablet/Mobil | Joystick (levá) | Tlačítko (pravá) | Tažení prstem |

## 🚀 Spuštění lokálně

```bash
npx serve .
```

Otevři `http://localhost:3000` v prohlížeči.

## 📦 Nasazení na Netlify

1. Pushni repo na GitHub
2. Propoj repo s Netlify
3. **Publish directory:** `.` (root)
4. Done – žádný build příkaz není potřeba

## 🛠 Tech Stack

- **Three.js** v0.162.0 (ES modules, CDN)
- **Vanilla JavaScript** (ES6+)
- **CSS3** – proměnné, animace, backdrop-filter, safe-area-inset
- **Web Audio API** – syntetizované zvuky
- **localStorage** – persistentní ukládání

## 📁 Struktura

```
block-quest-game/
├── index.html          # Hlavní HTML – všechny obrazovky a HUD
├── style.css           # Responzivní styly s animacemi
├── js/
│   └── game.js         # Herní engine – fyzika, levely, audio, UI
├── netlify.toml        # Netlify deploy konfigurace
├── package.json        # Metadata projektu
└── README.md
```

## 📄 Licence

MIT
