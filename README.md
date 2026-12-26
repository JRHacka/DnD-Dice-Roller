<div align="center">

# 🍺 Tavern Table 🎲

**Pull up a chair, grab your dice, and let's roll.**

A torchlit dice tray and party tracker for tabletop RPG nights, built for 5th-edition style games.

▶️ **Play it online: [jrhacka.github.io/DnD-Dice-Roller](https://jrhacka.github.io/DnD-Dice-Roller/)**

![Open index.html](https://img.shields.io/badge/just%20open-index.html-d4a64a?style=flat-square)
![No build step](https://img.shields.io/badge/build%20step-none-5fb37f?style=flat-square)
![3D dice](https://img.shields.io/badge/3D%20dice-Three.js-2a1d13?style=flat-square)

![Tavern Table in the painted Dungeon: four heroes face a pack of skeletons led by a giant brute in a torch-lit stone hall, above the dice tray, where eight glowing d6s have landed after Maelis casts Fireball](docs/screenshot.webp)

</div>

---

## 🚪 Getting started

**Play online:** open **[jrhacka.github.io/DnD-Dice-Roller](https://jrhacka.github.io/DnD-Dice-Roller/)** in any browser. Sign in with your email if you'd like your party saved to your account (optional).

**Or run it from the folder:**
1. Open `index.html` in any modern browser.
2. There is no step 2. 🎉

Keep the whole folder together: the page loads its styles, scripts and art from the folders next to it.

No install, no build step, no account needed. The page does need an internet connection, because it loads the 3D library ([Three.js](https://threejs.org)) and its fonts from the web. Accounts only work on the website, not from a folder on your computer.

> 🛠️ **Tinkering with the code?** The [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension for VS Code reloads the page every time you save.

---

## ✨ What's on the table

### 🎲 Real 3D dice
Click **Roll** and watch them go. The dice are tossed onto the table, bounce, tumble over each other, crash off the walls and settle flat, and **the number facing up is the number you rolled.** When they land, each rolled number lights up in a yellow glow and pops up so you can read it at a glance. With advantage or disadvantage, only the d20 you keep lights up.

| Die | How it reads |
|---|---|
| d6, d8, d10, d12, d20 | The number on the top face |
| d4 | The number at the corner pointing up, just like a real d4 |
| d100 | A round ball that rolls to a stop with the result facing you |

Roll up to **20 dice at once**, and mix any types you like: 2d6 + 1d8 for a sneak attack, 8d6 for a Fireball. They shrink to fit and bump into each other on the way.

### 🗺️ Scenes
Click **Scene** at the top to set the mood. Each scene is painted in a high-fantasy style and fills the whole page behind the dice tray and party, with the party in the middle of the action at the top and the floor running down behind the (slightly see-through) wooden panels:

| | Scene | What's happening |
|---|---|---|
| <img src="docs/scenes/tavern.webp" width="320" alt="The tavern: the party at a long table by the fire, a bard playing, regulars at the bar"> | 🍺 **Tavern** | The party shares a long table by the fire while a bard plays |
| <img src="docs/scenes/dungeon.webp" width="320" alt="The cave dungeon: the four heroes face a skeleton warband in a torch-lit stone hall"> | 💀 **Cave Dungeon** | The party battles a skeleton warband led by a hulking brute (the picture at the top) |
| <img src="docs/scenes/dungeon-mossy.webp" width="320" alt="The mossy dungeon: the same fight, framed by old mossy stone arches and a hanging chain"> | 🌿 **Mossy Dungeon** | The same fight, under old mossy arches |
| <img src="docs/scenes/cave.webp" width="320" alt="The dragon's cave: a red dragon crawls out of its treasure-filled lair toward the party"> | 🐉 **Dragon's Cave** | A red dragon crawls out of its lair breathing fire |
| <img src="docs/scenes/town.webp" width="320" alt="The town square: market stalls either side of a fountain, townsfolk and the party strolling in"> | 🏘️ **Town Square** | Market day, with stalls, a fountain and townsfolk |
| <img src="docs/scenes/tower.webp" width="320" alt="The wizard's tower: a dark wizard on his doorstep hurls purple fireballs at the party under a stormy sky"> | 🔥 **Wizard's Tower** | A dark wizard hurls purple fireballs from his doorstep |
| <img src="docs/scenes/castle.webp" width="320" alt="The castle: the party kneels on a red carpet before the king and queen, with the throne behind them"> | 👑 **Castle** | The king knights the kneeling party |

Every scene has real depth and atmosphere:
- **Layers** that shift slightly as you move the mouse
- **Real light**: torches, fires, candles, windows and magic flicker and glow over the painting
- **Life**: drifting dust and embers, characters who breathe and sway, and fireballs flying from the wizard's tower
- **Soft shadows** under everyone, and a color mood for each place

If your computer is set to *reduce motion*, the scenes hold still.

Your choice is saved.

### 🎨 Dice skins
Click **Dice skin** in the corner of the dice table to pick from 40 skins: classics, gemstones, metals, camo (woodland, desert, arctic, digital and more), marble, wood and cosmic. Or use **Make your own** to pick colors, a pattern and a finish. Your choice is saved.

### 🧮 The dice tray
- Tap a die to add it to the roll. Tap it again for more. Tap a die in the *Rolling* row to take one away, or **Clear** to start over.
- Add a modifier from **−10 to +30**.
- **Advantage and disadvantage** roll two d20s; the one you drop is crossed out.
- **Natural 20s** glow gold. **Natural 1s** glow red. 😬
- Say who's rolling and what they're trying (*"Pick the lock on the crypt door"*), and it goes in the log.

### ⚔️ Party and initiative
- Track every hero and monster's **HP, AC, level or CR** and **initiative modifier**.
- Deal damage or heal. HP bars go green, then gold, then red, and anyone at 0 HP is marked **Down**.
- Add conditions like *Poisoned*, *Prone* or *Concentrating*, and click a condition to clear it.
- **Roll initiative** for everyone at once, then step through turns and rounds.
- **Roll as** loads a character's initiative modifier straight into the dice tray.
- **Long rest** brings the heroes back to full HP and clears their conditions. Monsters get no such luck. 🐉

### 📜 Roll log
The last 40 rolls: when, who, what they were attempting, and how it went.

---

## 💾 Saving

Your party, the current fight and the roll log are saved in your browser, so they survive a refresh.

- Unless you sign in, your data stays on your device and is never sent anywhere.
- **Signed in** (on the website, with an emailed link: no password), your party, the current fight and the roll log are saved to your account, so they follow you to any device. Your scene and dice skin stay with each device. Signing out clears the account's party off that computer.
- **Signing in never overwrites a party by accident.** Your account's save is loaded first. If it's different from the party on your screen, you're asked which one to keep, and the other is kept as a backup on that device (bring it back from the 👤 menu). If your account can't be reached, nothing is sent to it until a reload gets through.
- Opening the file directly and opening it through Live Server count as different sites, so each keeps its own save.
- Clearing your browser's site data resets the table to the sample party.

---

## 🔮 How the dice work (for the curious)

When you click **Roll**, the result is decided first, using fair random numbers. Then:

1. **The whole roll is simulated instantly**: tosses, gravity, bounces, collisions and tumbling, all recorded step by step.
2. **The numbers are quietly rearranged** on each die, so the face that ends up on top shows what you actually rolled.
3. **The recording plays back** over two seconds.

So the dice look completely natural, and they always agree with the result. No loaded dice here.

---

## 🗺️ The road ahead

- 🎨 **More painted scenes and characters**, using the extra art already waiting (more guards, new poses for the king and queen, a fire-wielding sorcerer)
- 🔄 **Scenes that follow the story**, switching on their own as the adventure moves from tavern to dungeon
- ⚡ **Saved roll presets**, like *Longsword 1d8+3* or *Fireball 8d6*
- 🧾 **Typed formulas**, like `2d6+1d4+3`
- 💀 **Death saving throws** for characters at 0 HP
- 📋 **Fuller character sheets** with ability scores and saving throws

**Play together online**
- ✅ **A hosted site**: [play it in any browser](https://jrhacka.github.io/DnD-Dice-Roller/), with nothing to download
- ✅ **Accounts**: sign in with an emailed link (no password) and your party and roll log follow you to every device
- 📊 **Stats**: nat 20s and nat 1s, your luckiest and unluckiest rolls, averages per character
- 🧑‍🤝‍🧑 **Shared parties**: invite friends with a link, see everyone's rolls live, and let the DM run turn order
- 🔒 **Fair rolls in multiplayer**: rolled by the server, so nobody can fudge a nat 20

---

## 📁 What's in the box

```
index.html             The page itself: markup, plus the list of styles and scripts to load
css/style.css          Layout and components (tray, party cards, log, skin menu)
css/tavern.css         The theme: colors and the wooden panels
css/scenes.css         The full-page scene and the scene menu
css/scenekit.css       Scene kit: depth layers, lights, particles, overlays
css/mobile.css         Phones and touch screens: tap sizes, tighter layout
js/jumpbar.js          The Dice / Party / Log bar on phones
js/noise.js            Seeded random numbers and tiling noise (for skins and scenes)
js/config.js           The address and public key of the accounts service (Supabase)
js/storage.js          Saving and loading: in the browser, and to your account when signed in
js/account.js          The Sign in button and box
js/roll.js             The dice rules: works out a roll, nothing else
js/app.js              The party & initiative, roll log
js/tray.js             Dice pool, modifier, advantage, the Roll button
js/skins.js            The 40 dice skins, pattern painter and skin menu
js/figures.js          Small SVG drawing helpers (used for the scene kit's lights)
js/scenekit.js         Scene kit: tools for scenes with depth, light and atmosphere
js/scenes.js           The painted scenes, their cast, and the scene menu
js/dice3d.js           The 3D dice: shapes, numbers, physics, rolling, glow
supabase/schema.sql    The accounts database: one table and its access rules
docs/screenshot.webp   The picture at the top of this page
docs/scenes/           The scene pictures in the table above
assets/                Painted art for the scenes and characters (web-size WebP)
README.md              You are here
```

<div align="center">

*May your rolls be high and your fumbles be funny.* 🎲

</div>
