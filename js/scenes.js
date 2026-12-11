// Tavern Table · scenes.js
// The painted scenes, drawn behind the whole page, and the scene menu.
// Each scene is a painted background with painted characters placed on it, built with the scene kit (scenekit.js) for
// lights, particles and parallax. The frame's size (VIEW_W, VIEW_H, TOP, BOTTOM) is set in scenekit.js.

/* ---------- Painted figures ---------- */
// How tall each kind of character stands, in feet, by D&D lore: boots to the top of the head (hats, helmets,
// horns and raised weapons don't count). Dwarves stand 4–5 ft; elves and humans 5–6+ ft; our barbarian is a big one.
// Every painted character's size comes from here, so everyone keeps the same relative scale in every scene and pose.
const HEIGHT_FT = { elf: 5.75, human: 5.75, dwarf: 4.4, barbarian: 6.4, skeleton: 5.75, brute: 7, woman: 5.4, child: 4,
  king: 6.25, queen: 5.75 };   // the brute: a hulking undead. Royalty stands a head above most folk.
const UNITS_PER_FOOT = 24;                      // the scene's scale at the front of the floor: a 5′9″ hero is 138 units tall
// Each pose sheet: what kind of character it is, and how tall the standing body is in its images, in pixels
// (boots to the top of the head, worked out from eye level: eyes sit at ~93.5% of a body's height)
const SHEETS = {
  elf:    { kind: "elf",   body: 697 },
  wizard: { kind: "human", body: 630 },
  dwarf:  { kind: "dwarf", body: 545 },
  barbarian: { kind: "barbarian", body: 629 },
  // Every skeleton on this sheet is lunging (knees bent, legs spread), so eye level sits ~12% lower than standing:
  // the measured body (axe skeleton 521 px, brute 586 px) is divided by 0.88 to get their standing height.
  skeleton:  { kind: "skeleton",  body: 592 },
  skeletonBrute: { kind: "brute", body: 666 },   // same sheet, but he's his own kind
  // Tavern folk. Seated figures are measured from their eye level too: a seated eye sits at ~74% of standing
  // height (calibrated on the heroes' sitting poses), so body = (feet − eye) / 0.74. Each figure has its own entry,
  // since the tavern sheets weren't drawn at one consistent scale.
  barkeep:          { kind: "human", body: 830 },    // standing
  bard:             { kind: "human", body: 1004 },
  patronRedcap:     { kind: "human", body: 923 },
  patronStraw:      { kind: "human", body: 931 },
  patronGreencloak: { kind: "woman", body: 1011 },
  patronBluedress:  { kind: "woman", body: 892 },
  patronHood:       { kind: "human", body: 881 },
  patronFeather:    { kind: "human", body: 1011 },
  walkerSack:       { kind: "human", body: 775 },    // standing (mid-stride)
  // Town folk (standing; the two women share their sheet's scale, as do the two merchants)
  walkerWomen:      { kind: "woman", body: 748 },
  merchants:        { kind: "human", body: 717 },
  oldwoman:         { kind: "woman", body: 681 },
  potter:           { kind: "human", body: 745 },
  kid:              { kind: "child", body: 1154 },
  // Tower and castle
  darkWizard:       { kind: "human", body: 1048 },   // lunging: eye-level body / 0.88
  king:             { kind: "king", body: 821 },
  queen:            { kind: "queen", body: 771 },    // same sheet as the king, measured at his pixel scale: 821 × 5.4 / 5.75
  guards:           { kind: "human", body: 735 },
  guardWoman:       { kind: "woman", body: 690 }
};
// Each image: its size and the box around the character, in pixels (measured from the images), and its sheet.
// Every pose in a sheet has the same height with the feet on the bottom edge, so they all share one scale.
const PAINTED = {
  elfAim:          { src: "assets/characters/elf-aim.webp",                 w: 449,  h: 807,  box: [4, 74, 445, 805], sheet: "elf" },
  wizardCast:      { src: "assets/characters/wizard-cast.webp",             w: 542,  h: 833,  box: [4, 228, 538, 831], orb: [467, 321], sheet: "wizard" },
  dwarfSwing:      { src: "assets/characters/dwarf-swing.webp",             w: 349,  h: 700,  box: [4, 13, 345, 698], sheet: "dwarf" },
  barbarianSwing:  { src: "assets/characters/barbarian-swing.webp",         w: 455,  h: 716,  box: [4, 19, 451, 714], sheet: "barbarian" },
  barbarianRaise:  { src: "assets/characters/barbarian-raise.webp",         w: 493,  h: 716,  box: [4, 4, 489, 714], sheet: "barbarian" },
  dwarfReady:      { src: "assets/characters/dwarf-ready.webp",             w: 443,  h: 700,  box: [4, 206, 439, 698], sheet: "dwarf" },
  // More poses and everyone else (town, tower, castle). Stalls: props, ~9 ft to the top of the awning.
  elfStand:        { src: "assets/characters/elf-stand.webp", w: 335, h: 807, box: [4, 105, 331, 805], sheet: "elf" },
  wizardStand:     { src: "assets/characters/wizard-stand.webp", w: 317, h: 833, box: [4, 158, 313, 831], sheet: "wizard" },
  dwarfStand:      { src: "assets/characters/dwarf-stand.webp", w: 356, h: 700, box: [4, 138, 352, 698], sheet: "dwarf" },
  barbarianStand:  { src: "assets/characters/barbarian-stand.webp", w: 394, h: 716, box: [4, 58, 390, 714], sheet: "barbarian" },
  elfAimUp:        { src: "assets/characters/elf-aim-up.webp", w: 465, h: 807, box: [4, 4, 461, 805], sheet: "elf" },
  wizardRaise:     { src: "assets/characters/wizard-raise.webp", w: 503, h: 833, box: [4, 4, 499, 831], sheet: "wizard", orb: [396, 83] },
  dwarfRaise:      { src: "assets/characters/dwarf-raise.webp", w: 337, h: 700, box: [4, 4, 333, 698], sheet: "dwarf" },
  elfKneel:        { src: "assets/characters/elf-kneel.webp", w: 390, h: 807, box: [4, 363, 386, 805], sheet: "elf" },
  wizardKneel:     { src: "assets/characters/wizard-kneel.webp", w: 360, h: 833, box: [4, 281, 356, 831], sheet: "wizard" },
  dwarfKneel:      { src: "assets/characters/dwarf-kneel.webp", w: 351, h: 700, box: [4, 272, 347, 698], sheet: "dwarf" },
  barbarianKneel:  { src: "assets/characters/barbarian-kneel.webp", w: 467, h: 716, box: [4, 274, 463, 714], sheet: "barbarian" },
  darkWizard:      { src: "assets/characters/dark-wizard.webp", w: 1084, h: 1298, box: [4, 4, 1080, 1296], sheet: "darkWizard", hand: [40, 750] },
  king:            { src: "assets/characters/king-knighting.webp", w: 1046, h: 886, box: [4, 4, 1042, 884], sheet: "king" },
  queen:           { src: "assets/characters/queen-knighting.webp", w: 587, h: 886, box: [4, 8, 583, 884], sheet: "queen" },
  guardSpear:      { src: "assets/characters/guard-spear.webp", w: 308, h: 869, box: [4, 4, 304, 867], sheet: "guards" },
  guardHalberd:    { src: "assets/characters/guard-halberd.webp", w: 314, h: 869, box: [4, 8, 310, 867], sheet: "guards" },
  guardCaptain:    { src: "assets/characters/guard-captain.webp", w: 544, h: 869, box: [4, 84, 540, 867], sheet: "guards" },
  guardSpear2:     { src: "assets/characters/guard-spear-2.webp", w: 294, h: 869, box: [4, 8, 290, 867], sheet: "guardWoman" },
  merchantCoin:    { src: "assets/characters/merchant-coin.webp", w: 496, h: 784, box: [4, 4, 492, 782], sheet: "merchants" },
  merchantPotion:  { src: "assets/characters/merchant-potion.webp", w: 465, h: 784, box: [4, 38, 461, 782], sheet: "merchants" },
  oldwoman:        { src: "assets/characters/oldwoman-apple.webp", w: 442, h: 784, box: [4, 78, 438, 782], sheet: "oldwoman" },
  potter:          { src: "assets/characters/potter-jug.webp", w: 349, h: 784, box: [4, 11, 345, 782], sheet: "potter" },
  walkerBasket:    { src: "assets/characters/walker-basket.webp", w: 380, h: 784, box: [4, 22, 376, 782], sheet: "walkerWomen" },
  walkerFlowers:   { src: "assets/characters/walker-flowers.webp", w: 364, h: 784, box: [4, 22, 360, 782], sheet: "walkerWomen" },
  kid:             { src: "assets/characters/kid-run.webp", w: 906, h: 1397, box: [4, 4, 902, 1395], sheet: "kid" },
  stallFruit:      { src: "assets/characters/stall-fruit.webp", w: 833, h: 782, box: [4, 4, 829, 780], size: 216 },
  stallPottery:    { src: "assets/characters/stall-pottery.webp", w: 842, h: 782, box: [4, 4, 838, 780], size: 216 },
  // The dragon (faces left): sized by eye, since it's not on the height chart. jaw: the fire in its mouth.
  dragon:          { src: "assets/characters/dragon.webp",                  w: 1702, h: 648,  box: [4, 4, 1698, 646], size: 250, jaw: [155, 494] },
  // The undead (all face left)
  skelSpear:       { src: "assets/characters/skeleton-spear.webp",          w: 651,  h: 708,  box: [4, 245, 647, 706], sheet: "skeleton" },
  skelAxe:         { src: "assets/characters/skeleton-axe.webp",            w: 432,  h: 708,  box: [4, 4, 428, 706], sheet: "skeleton" },
  skelBow:         { src: "assets/characters/skeleton-bow.webp",            w: 475,  h: 708,  box: [4, 80, 471, 706], sheet: "skeleton" },
  skelBrute:       { src: "assets/characters/skeleton-brute.webp",          w: 635,  h: 708,  box: [4, 62, 631, 706], sheet: "skeletonBrute" },
  // The heroes sitting (each on its hero's sheet, so they keep their heights). The dwarf's faces left.
  elfSit:          { src: "assets/characters/elf-sit-mug.webp",             w: 346,  h: 807,  box: [4, 232, 342, 805], sheet: "elf" },
  wizardSit:       { src: "assets/characters/wizard-sit.webp",              w: 352,  h: 833,  box: [4, 272, 348, 831], sheet: "wizard" },
  dwarfSit:        { src: "assets/characters/dwarf-sit-mug.webp",           w: 350,  h: 700,  box: [4, 210, 346, 698], sheet: "dwarf" },
  barbarianSit:    { src: "assets/characters/barbarian-sit-mug.webp",       w: 416,  h: 716,  box: [4, 173, 412, 714], sheet: "barbarian" },
  // Tavern folk (the barkeep faces left; the rest face right)
  barkeep:         { src: "assets/characters/barkeep.webp",                 w: 648,  h: 870,  box: [4, 7, 644, 868], sheet: "barkeep" },
  bard:            { src: "assets/characters/bard.webp",                    w: 616,  h: 870,  box: [4, 4, 612, 868], sheet: "bard" },
  patronRedcap:    { src: "assets/characters/patron-redcap.webp",           w: 405,  h: 810,  box: [4, 51, 401, 808], sheet: "patronRedcap" },
  patronStraw:     { src: "assets/characters/patron-straw.webp",            w: 504,  h: 876,  box: [4, 39, 500, 874], sheet: "patronStraw" },
  patronGreencloak:{ src: "assets/characters/patron-greencloak.webp",       w: 521,  h: 876,  box: [4, 11, 517, 874], sheet: "patronGreencloak" },
  patronHood:      { src: "assets/characters/patron-hood.webp",             w: 454,  h: 810,  box: [4, 93, 450, 808], sheet: "patronHood" },
  patronFeather:   { src: "assets/characters/patron-feather.webp",          w: 610,  h: 876,  box: [4, 4, 606, 874], sheet: "patronFeather" },
  walkerSack:      { src: "assets/characters/walker-sack.webp",             w: 431,  h: 784,  box: [4, 4, 427, 782], sheet: "walkerSack" },   // faces left
  // Props, sized by their real height: the tabletop is 2′6″ up (at 180 of 584 px), the bar top 3′6″ (also at 180)
  table:           { src: "assets/characters/table-candle.webp",            w: 561,  h: 586,  box: [4, 4, 557, 584], size: 87, flame: [190, 25] },
  bar:             { src: "assets/characters/bar-counter.webp",             w: 1127, h: 586,  box: [4, 5, 1123, 584], size: 122 },
};
// How big to draw an image (its full height, in scene units). scale: extra sizing for depth, e.g. 0.95 for a back row.
// Also returns how tall the character's body is on screen (for its shadow).
function paintedSize(who, scale = 1) {
  const p = PAINTED[who];
  if (!p.sheet) return { size: p.size * scale, body: p.size * scale * 0.95 };   // props and one-off images
  const { kind, body } = SHEETS[p.sheet], tall = HEIGHT_FT[kind] * UNITS_PER_FOOT * scale;
  return { size: tall * p.h / body, body: tall };
}
// A painted character standing at (x, floor), with the kit's soft shadow under its feet. Returns the shadow's SVG.
// o: scale (depth), plus figure options like face, anim and filter.
// stretch: widen an image (props only, e.g. to turn a round table into a long one).
const painted = (k, who, x, floor, { scale = 1, stretch = 1, ...o } = {}) => {
  const { size, body } = paintedSize(who, scale), p = PAINTED[who];
  const box = [p.box[0] * stretch, p.box[1], p.box[2] * stretch, p.box[3]];
  k.figure({ ...p, w: p.w * stretch, box, x, y: floor, size, ...o });
  return k.shadow(x, floor + 1, body * 0.43 * stretch);
};
// Where a spot in a character's image (pixels) lands in the scene, for a character placed by painted() at (x, floor)
const paintedPoint = (who, x, floor, [px, py], scale = 1) => {
  const { h, box: [l, , r, b] } = PAINTED[who], s = paintedSize(who, scale).size / h;
  return { x: x + (px - (l + r) / 2) * s, y: floor - (b - py) * s };
};

/* ---------- The dungeon (two versions: rubble or mossy arches in front) ---------- */
function paintedDungeonArt(front = "dungeon-front.webp") {
  const floor = 296;
  const k = sceneKit({ air: "#0b1416", vignette: 0.55, grain: 0.06, seed: 4,
    figureFilter: "brightness(.8) contrast(1.05) saturate(.88) sepia(.12)" });   // dim and warm them to the torchlight
  // The painting covers the frame (1536 × 1024 drawn 1600 wide), moved up so its floor meets the ground line
  const paint = (file) => `<image href="assets/scenes/${file}" x="0" y="-100" width="1600" height="1067" preserveAspectRatio="none"/>`;

  const wizard = { who: "wizardCast", x: 480 };    // used for the wizard and for the glow on his orb

  // Mid: the painting, the shadows, and everyone on the floor (all at one depth, so feet stay put)
  k.layer("mid", () =>
    paint("dungeon.webp") +
    // the party, left of center, facing right
    painted(k, "elfAim", 380, floor) +
    painted(k, wizard.who, wizard.x, floor) +
    painted(k, "dwarfSwing", 580, floor, { anim: "lunge" }) +
    painted(k, "barbarianSwing", 690, floor, { anim: "lunge" }) +
    // the undead, right of center, facing left: the archer in the back row, the giant anchoring the right flank
    painted(k, "skelBow", 1060, floor - 14, { scale: 0.965, face: -1, filter: "brightness(.74) contrast(1.05) saturate(.85) sepia(.12)" }) +
    painted(k, "skelBrute", 1215, floor - 4, { face: -1, anim: "lunge" }) +
    // front row: on the ground line, leading the charge
    painted(k, "skelAxe", 1000, floor + 2, { face: -1, anim: "lunge" }) +
    painted(k, "skelSpear", 870, floor + 2, { face: -1, anim: "lunge" }));

  // Torch glows on the painted torches, so they flicker (the painting already has the torches themselves)
  for (const [x, y] of [[193, 67], [758, 75], [1415, 77]])
    k.light({ kind: "torch", x, y, layer: "mid", ground: 270, radius: 170, strength: 0.25 });
  // The orb on the wizard's staff
  const orb = paintedPoint(wizard.who, wizard.x, floor, PAINTED[wizard.who].orb);
  k.light({ kind: "magic", x: orb.x, y: orb.y, layer: "mid", color: "#9fe8ff", radius: 75, strength: 0.45 });

  // Foreground: the rubble overlay, framing the edges
  k.layer("foreground", () => paint(front));

  // Dust drifting in the torchlight
  k.particles({ kind: "dust", layer: "near", x0: 110, x1: 300, y0: 40, y1: 260, count: 14, color: "#ffd9a0" })
   .particles({ kind: "dust", layer: "near", x0: 660, x1: 860, y0: 40, y1: 260, count: 12, color: "#ffd9a0" })
   .particles({ kind: "dust", layer: "near", x0: 1320, x1: 1510, y0: 40, y1: 260, count: 14, color: "#ffd9a0" });
  return k.build();
}

/* ---------- Painted stage: the layout recipe every painted scene uses ---------- */
// file: the background painting (1536 × 1024). floorRow: the image row where the characters' feet go.
// squash: draw the painting as if this wide vertically (1600 = true shape; less shows a taller slice, as a mild
//   horizontal stretch of the room only). drop: draw the scene this much lower (the panels move down with it;
//   set the same drop on the SCENES entry). zoom: scales the whole cast to match the painting (proportions between
//   characters still come only from the height chart).
// Returns floor (the feet line), at(ix, iy) (a spot in the painting, in the scene), put(who, x, y, o) (a painted
// character, zoomed), backdrop() (the painting, plus a mirrored copy below so the floor carries on behind the
// panels), and frame(file, { w, bottom }) (a foreground frame's left and right halves, tucked into the corners).
let stageId = 0;
function paintedStage(k, file, { floorRow, squash = 1400, drop = 0, zoom = 1 }) {
  const SX = 1600 / 1536, SY = squash / 1536, floor = 296 + drop, BG_Y = floor - floorRow * SY;
  const img = (f, x, y, w, h = w * 1024 / 1536) => `<image href="assets/scenes/${f}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;
  const id = `stage${++stageId}`;
  return {
    floor,
    at: (ix, iy) => ({ x: ix * SX, y: BG_Y + iy * SY }),
    put: (who, x, y, o = {}) => painted(k, who, x, y, { ...o, scale: (o.scale || 1) * zoom }),
    pointOf: (who, x, y, pt, o = {}) => paintedPoint(who, x, y, pt, (o.scale || 1) * zoom),
    backdrop: () => img(file, 0, BG_Y, 1600, 1024 * SY) +
      `<g transform="translate(0 ${2 * (BG_Y + 1024 * SY)}) scale(1 -1)">${img(file, 0, BG_Y, 1600, 1024 * SY)}</g>`,
    frame(f, { w = 1100, bottom = 440 }) {
      const h = w * 1024 / 1536, y = bottom - h;
      k.defs(`<clipPath id="${id}L"><rect x="0" y="-100" width="${w / 2}" height="1300"/></clipPath>` +
        `<clipPath id="${id}R"><rect x="${1600 - w / 2}" y="-100" width="${w / 2}" height="1300"/></clipPath>`);
      return `<g clip-path="url(#${id}L)">${img(f, 0, y, w)}</g><g clip-path="url(#${id}R)">${img(f, 1600 - w, y, w)}</g>`;
    }
  };
}

/* ---------- The tavern ---------- */
const TAVERN_DROP = 90;                         // the tavern is drawn this much lower (and the panels move down with it)
function paintedTavernArt() {
  const k = sceneKit({ air: "#2a1a10", vignette: 0.5, grain: 0.05, seed: 2,
    figureFilter: "brightness(.92) contrast(1.03) saturate(.95) sepia(.1)" });     // warm them to the firelight
  // Row 650 is the floor in front of the wall. The painting is drawn "closer" than the dungeon's (its mantel candles
  // are as big as a person there), so the cast is zoomed up: 1.45 at true shape, less with the squash.
  const st = paintedStage(k, "tavern.webp", { floorRow: 650, squash: 1400, drop: TAVERN_DROP, zoom: 1.45 * 1400 / 1600 });
  const { floor, put } = st;
  const back = { scale: 0.97 };                                     // farther from you: a touch smaller and higher
  const TABLE = { x: 715, stretch: 2.1 };                           // the party's long table (tabletop still 2′6″ high)

  k.layer("mid", () =>
    st.backdrop() +
    // by the hearth: the bard plays for the room
    put("bard", 205, floor) +
    // a small table between the hearth and the party: a hooded traveler and a feathered regular
    put("patronHood", 335, floor - 6, back) +
    put("patronFeather", 478, floor - 6, { ...back, flip: true, face: -1 }) +
    put("table", 405, floor + 2, { anim: "still" }) +
    // the party around one long table: the two behind it first, then the two at the ends, then the table
    put("barbarianSit", 680, floor - 12, back) +
    put("wizardSit", 770, floor - 12, { ...back, flip: true, face: -1 }) +
    put("elfSit", 585, floor) +
    put("dwarfSit", 835, floor, { face: -1 }) +
    put("table", TABLE.x, floor + 4, { stretch: TABLE.stretch, anim: "still" }) +
    // by the bar: three regulars round their table, the barkeep serving from behind the counter
    put("patronGreencloak", 960, floor - 8, back) +
    put("patronStraw", 1040, floor - 4, back) +
    put("patronRedcap", 1120, floor) +
    put("table", 1040, floor + 10, { stretch: 1.6, anim: "still" }) +
    put("barkeep", 1300, floor - 22, back) +
    put("bar", 1275, floor + 2, { anim: "still" }) +
    // just in the door by the window, heading for the bar with his sack
    put("walkerSack", 1470, floor + 6, { face: -1 }));

  // Firelight from the hearth, and the candle on the party's table (kept small so it doesn't wash out the barbarian)
  const hearth = st.at(225, 555);
  k.light({ kind: "fire", x: hearth.x, y: hearth.y, layer: "mid", ground: floor, radius: 230, strength: 0.4 });
  const flame = st.pointOf("table", 0, floor + 4, PAINTED.table.flame);
  k.light({ kind: "lamp", x: TABLE.x + flame.x * TABLE.stretch, y: flame.y, layer: "mid", radius: 35, strength: 0.14 });

  // Foreground: the frame's halves in the corners, sitting lower than the scene (its lanterns show in the top corners)
  k.layer("foreground", () => st.frame("tavern-front.webp", { w: 1100, bottom: 440 + TAVERN_DROP * 1.6 }));
  k.particles({ kind: "embers", layer: "near", x0: hearth.x - 40, x1: hearth.x + 40, y0: hearth.y - 50, y1: hearth.y + 10, count: 12 })
   .particles({ kind: "dust", layer: "near", x0: 200, x1: 1400, y0: TAVERN_DROP, y1: floor - 16, count: 26, color: "#ffd9a0" });
  return k.build();
}

/* ---------- The dragon's cave ---------- */
const CAVE_DROP = 90;
function paintedCaveArt() {
  const k = sceneKit({ air: "#3a2030", vignette: 0.5, grain: 0.05, seed: 3,
    figureFilter: "brightness(.9) contrast(1.04) saturate(.95) sepia(.08)" });     // dusk light on the cast
  const st = paintedStage(k, "cave.webp", { floorRow: 640, squash: 1400, drop: CAVE_DROP, zoom: 1.05 });
  const { floor, put } = st;
  const DRAGON = { x: 1150, y: floor - 6 };
  const wizard = { who: "wizardCast", x: 470 };

  k.layer("mid", () =>
    st.backdrop() +
    // the dragon crawls out of its lair toward the party
    put("dragon", DRAGON.x, DRAGON.y, { face: -1, anim: "breathe" }) +
    // the party stands its ground, left of center, facing it
    put("elfAim", 375, floor) +
    put(wizard.who, wizard.x, floor) +
    put("dwarfReady", 580, floor, { anim: "lunge" }) +
    put("barbarianRaise", 680, floor, { anim: "lunge" }));

  // The fire glowing deep in the lair, the fire in the dragon's jaws, and the wizard's orb
  const lair = st.at(1180, 380);
  k.light({ kind: "fire", x: lair.x, y: lair.y, layer: "mid", radius: 200, color: "#ff5a1a", strength: 0.35 });
  const jaw = st.pointOf("dragon", DRAGON.x, DRAGON.y, PAINTED.dragon.jaw);
  k.light({ kind: "fire", x: jaw.x, y: jaw.y, layer: "mid", ground: floor, radius: 160, color: "#ff7a30", strength: 0.45 });
  const orb = st.pointOf(wizard.who, wizard.x, floor, PAINTED[wizard.who].orb);
  k.light({ kind: "magic", x: orb.x, y: orb.y, layer: "mid", color: "#9fe8ff", radius: 70, strength: 0.4 });

  // The frame's art runs straight off its top and bottom edges through solid rock, so it's drawn big enough
  // (900 tall) to put both edges out of sight on a 16:9 window, instead of ending in hard lines beside the panels
  k.layer("foreground", () => st.frame("cave-front.webp", { w: 1350, bottom: 864 }));
  k.particles({ kind: "embers", layer: "near", x0: jaw.x - 60, x1: jaw.x + 120, y0: jaw.y - 40, y1: floor - 10, count: 22 })
   .particles({ kind: "embers", layer: "mid", x0: lair.x - 120, x1: lair.x + 120, y0: lair.y - 60, y1: floor - 30, count: 14 });
  return k.build();
}

/* ---------- The town square ---------- */
const TOWN_DROP = 90;
function paintedTownArt() {
  const k = sceneKit({ air: "#cfe0ee", vignette: 0.25, grain: 0.04, seed: 5, cast: -0.9,
    figureFilter: "brightness(1) contrast(1.02) saturate(1)" });
  const st = paintedStage(k, "town.webp", { floorRow: 600, squash: 1400, drop: TOWN_DROP, zoom: 1.25 });
  const { floor, put } = st;
  // The market stalls stand back against the shop fronts (where the houses meet the cobbles, painting row ~548),
  // either side of the fountain. That far back the painting is ~23 px per foot against ~33 at the front, so ×0.72.
  const far = { scale: 0.72 };
  const fruit = st.at(430, 548), pottery = st.at(1200, 548);
  fruit.y += 7; pottery.y += 7;                     // sink the bases into the cobbles, so the bottom plank overlaps them
  // A stall needs its own shadow (a character's is far too small), or its flat bottom edge looks lifted off the
  // ground. In this sunny square (sun up and to the right) it falls forward onto the cobbles and off to the left.
  const stallShadow = (who, { x, y }) => {
    const width = paintedSize(who, far.scale * 1.25).size * PAINTED[who].w / PAINTED[who].h, l = x - width / 2, r = x + width / 2;
    const DEPTH = 22, SLANT = 26;                   // how far the shadow reaches toward you, and how far it leans left
    return `<polygon points="${l + 6},${y - 3} ${r - 6},${y - 3} ${r - SLANT},${y + DEPTH} ${l - SLANT},${y + DEPTH}" fill="#2a1a0c" opacity=".5" filter="url(#blur)"/>` +
      `<rect x="${l + 4}" y="${y - 2}" width="${width - 8}" height="5" fill="#1a1008" opacity=".8" filter="url(#blur)"/>`;   // where the base meets the ground
  };
  k.layer("mid", () =>
    st.backdrop() +
    // the market: a stall either side of the fountain, each with its keeper out front
    stallShadow("stallFruit", fruit) + put("stallFruit", fruit.x, fruit.y, { ...far, anim: "still" }) +
    put("oldwoman", fruit.x + 115, fruit.y + 6, far) +
    stallShadow("stallPottery", pottery) + put("stallPottery", pottery.x, pottery.y, { ...far, anim: "still" }) +
    // (kept clear of the fountain's planter: it's nearer to you than he is, so overlapping it left his foot in the air)
    put("potter", pottery.x - 75, pottery.y + 6, { ...far, flip: true, face: -1 }) +
    // townsfolk going about their day
    put("walkerBasket", 880, floor + 6) +
    put("merchantPotion", 1260, floor + 2, { flip: true, face: -1 }) +
    put("merchantCoin", 1355, floor + 8) +
    put("walkerFlowers", 1460, floor + 4, { flip: true, face: -1 }) +
    put("kid", 790, floor + 14) +
    // the party, strolling in from the left
    put("elfStand", 190, floor + 10) +
    put("wizardStand", 275, floor + 10) +
    put("dwarfStand", 365, floor + 10) +
    put("barbarianStand", 460, floor + 10));
  // Drawn 900 tall like the cave's frame, so its top and bottom edges are off-screen (no hard lines beside the panels)
  k.layer("foreground", () => st.frame("town-front.webp", { w: 1350, bottom: 864 }));
  k.particles({ kind: "dust", layer: "near", x0: 100, x1: 1500, y0: TOWN_DROP, y1: floor - 20, count: 14, color: "#fff8e0" });
  return k.build();
}

/* ---------- The wizard's tower ---------- */
const TOWER_DROP = 90;
function paintedTowerArt() {
  const k = sceneKit({ air: "#3a2a5a", vignette: 0.55, grain: 0.05, seed: 6,
    figureFilter: "brightness(.85) contrast(1.04) saturate(.92) hue-rotate(-6deg)" });   // storm light
  const st = paintedStage(k, "tower.webp", { floorRow: 620, squash: 1400, drop: TOWER_DROP, zoom: 1.05 });
  const { floor, put } = st;
  // The dark wizard on the top step in front of his door (farther away, so smaller), hurling fireballs at the party
  const landing = st.at(1248, 487), DW = { x: landing.x, y: landing.y, scale: 0.85 };
  const wizard = { who: "wizardRaise", x: 470 };
  const hand = st.pointOf("darkWizard", DW.x, DW.y, PAINTED.darkWizard.hand, DW);
  const fs = paintedSize("darkWizard", DW.scale * 1.05).size / PAINTED.darkWizard.h, FW = 279 * fs, FH = 381 * fs;
  // Each fireball burns out against the party's shield, just in front of the barbarian (x 665), before it reaches anyone
  const BLAST_X = 800;
  const FLY = 2.6, shots = [{ to: [BLAST_X, floor - 70], delay: 0 }, { to: [BLAST_X - 30, floor - 110], delay: 0.9 }, { to: [BLAST_X + 30, floor - 45], delay: 1.75 }];
  let fireballs = "";
  for (const sh of shots) {
    const dx = sh.to[0] - hand.x, dy = sh.to[1] - hand.y;
    fireballs += `<g class="kit-fly" style="--fx:${dx}px;--fy:${dy}px;animation-duration:${FLY}s;animation-delay:-${sh.delay}s">` +
      `<image href="assets/characters/dark-fireball.webp" x="${hand.x - FW * 0.35}" y="${hand.y - FH * 0.65}" width="${FW}" height="${FH}"/></g>`;
    k.light({ kind: "magic", x: hand.x, y: hand.y, layer: "mid", color: "#c060ff", radius: 110, strength: 0.5, sweep: { dx, dy, dur: FLY, delay: sh.delay } });
    k.light({ kind: "magic", x: hand.x, y: floor - 6, layer: "mid", color: "#b050ff", radius: 150, strength: 0.4, sweep: { dx, dy: 0, dur: FLY, delay: sh.delay } });
  }
  k.layer("mid", () =>
    st.backdrop() +
    put("darkWizard", DW.x, DW.y, { scale: DW.scale, face: -1, anim: "lunge", filter: "brightness(1.08) contrast(1.15) saturate(1.1) drop-shadow(0 0 6px #000)" }) +
    fireballs +
    // the party below, the wizard holding up his shield spell
    put("elfAimUp", 380, floor) +
    put(wizard.who, wizard.x, floor) +
    put("dwarfRaise", 570, floor, { anim: "lunge" }) +
    put("barbarianRaise", 665, floor, { anim: "lunge" }));
  // purple light from the tower's braziers (none on the dark wizard: screen-blended light washes out his robes), and the party's shield
  for (const [ix, iy] of [[990, 430], [1370, 430]]) {
    const p = st.at(ix, iy);
    k.light({ kind: "magic", x: p.x, y: p.y, layer: "mid", color: "#c050ff", radius: 120, strength: 0.4 });
  }
  const orb = st.pointOf(wizard.who, wizard.x, floor, PAINTED[wizard.who].orb);
  k.light({ kind: "magic", x: orb.x, y: orb.y + 60, layer: "mid", color: "#7fe3ff", radius: 210, strength: 0.25 });
  // the blast where they land
  k.light({ kind: "fire", x: BLAST_X, y: floor, layer: "mid", ground: floor + 2, radius: 160, color: "#c060ff", strength: 0.35 });
  // Drawn 900 tall like the cave's frame, so its top and bottom edges are off-screen (no hard lines beside the panels)
  k.layer("foreground", () => st.frame("tower-front.webp", { w: 1350, bottom: 864 }));
  k.particles({ kind: "embers", layer: "near", x0: BLAST_X - 50, x1: BLAST_X + 70, y0: floor - 110, y1: floor - 4, count: 16, color: "#d080ff" });
  return k.build();
}

/* ---------- The castle ---------- */
const CASTLE_DROP = 90;
function paintedCastleArt() {
  const k = sceneKit({ air: "#a08a6a", vignette: 0.4, grain: 0.04, seed: 8,
    figureFilter: "brightness(.95) contrast(1.03) saturate(.98) sepia(.08)" });
  // Zoom from the throne: its armrests stand ~85 px above the seat base (~2.5 ft), so ~34 px per foot back on the
  // dais. The front carpet is nearer, so it gets more: 1.55 is ~41 px per foot there (1.2 made the throne look huge).
  const st = paintedStage(k, "castle.webp", { floorRow: 640, squash: 1400, drop: CASTLE_DROP, zoom: 1.55 });
  const { floor, put } = st;
  const back = { scale: 0.96 };
  k.layer("mid", () =>
    st.backdrop() +
    // guards keep watch at either side
    put("guardSpear", 230, floor - 6, back) +
    put("guardSpear2", 1420, floor - 6, { ...back, flip: true, face: -1 }) +
    put("guardHalberd", 1330, floor - 6, { ...back, flip: true, face: -1 }) +
    // the queen looks on; the king knights the party, kneeling before him in a row
    put("queen", 1203, floor - 10, back) +
    put("king", 984, floor, { face: -1 }) +
    put("wizardKneel", 377, floor) +
    put("elfKneel", 493, floor) +
    put("dwarfKneel", 609, floor) +
    put("barbarianKneel", 745, floor));
  // daylight shafts from the two windows, and the candle sconces
  for (const ix of [290, 650]) {
    const w = st.at(ix, 230);
    k.light({ kind: "window", x: w.x, y: w.y, layer: "mid", ground: floor, w: 100, h: 280, color: "#fff2d0", strength: 0.22, radius: 150 });
    k.particles({ kind: "dust", layer: "near", x0: w.x - 80, x1: w.x + 120, y0: w.y, y1: floor - 10, count: 12, color: "#fff4d8" });
  }
  for (const [ix, iy] of [[470, 370], [930, 370], [1360, 370]]) {
    const c = st.at(ix, iy);
    k.light({ kind: "lamp", x: c.x, y: c.y, layer: "mid", radius: 90, strength: 0.25 });
  }
  // Drawn 900 tall like the cave's frame, so its top and bottom edges are off-screen (no hard lines beside the panels)
  k.layer("foreground", () => st.frame("castle-front.webp", { w: 1350, bottom: 864 }));
  return k.build();
}

/* ---------- The catalog ---------- */
const SCENES = [
  { id: "tavern", name: "Tavern", blurb: "Mugs up by the fire", art: paintedTavernArt, thumb: "assets/scenes/tavern.webp", drop: TAVERN_DROP },
  { id: "dungeon", name: "Cave Dungeon", blurb: "The dead don't stay down", art: () => paintedDungeonArt("dungeon-front.webp"), thumb: "assets/scenes/dungeon.webp" },
  { id: "dungeon-mossy", name: "Mossy Dungeon", blurb: "Bones under the old arches", art: () => paintedDungeonArt("dungeon-front-arch.webp"), thumb: "assets/scenes/dungeon.webp" },
  { id: "cave", name: "Dragon's Cave", blurb: "Something stirs in the mountain", art: paintedCaveArt, thumb: "assets/scenes/cave.webp", drop: CAVE_DROP },
  { id: "town", name: "Town Square", blurb: "Market day", art: paintedTownArt, thumb: "assets/scenes/town.webp", drop: TOWN_DROP },
  { id: "tower", name: "Wizard's Tower", blurb: "Incoming!", art: paintedTowerArt, thumb: "assets/scenes/tower.webp", drop: TOWER_DROP },
  { id: "castle", name: "Castle", blurb: "Arise, heroes of the realm", art: paintedCastleArt, thumb: "assets/scenes/castle.webp", drop: CASTLE_DROP }
];
const DEFAULT_SCENE = "tavern";
// Saves from before 2026-12-11 may hold a test id like "tavern-painted"; it now goes by the plain id
const sceneById = id => { id = String(id || "").replace(/-painted$/, ""); return SCENES.find(s => s.id === id) || SCENES[0]; };
// Each scene's art is a kit-built scene, { html, ... } (see scenekit.js), built the first time it's shown
const artCache = new Map();
const sceneArt = s => { if (!artCache.has(s.id)) artCache.set(s.id, s.art()); return artCache.get(s.id); };

function applyScene(id) {
  const s = sceneById(id);
  $("sceneArt").innerHTML = sceneArt(s).html;
  kitMount($("sceneArt"));                             // mouse parallax, for kit-built scenes
  document.documentElement.dataset.scene = s.id;
  document.documentElement.style.setProperty("--scene-drop", s.drop || 0);   // panels move down with a lowered scene
  settings.scene = s.id; save();
  document.querySelectorAll(".scene-card").forEach(b => b.setAttribute("aria-pressed", b.dataset.id === s.id));
}

// --- The scene menu: a card per scene, with its painting as the picture
function buildSceneMenu() {
  $("sceneList").innerHTML = SCENES.map(s =>
    `<button type="button" class="scene-card" data-id="${s.id}" aria-pressed="${s.id === sceneById(settings.scene || DEFAULT_SCENE).id}">` +
    `<img alt="" src="${s.thumb}">` +
    `<span><b>${esc(s.name)}</b> ${esc(s.blurb)}</span></button>`).join("");
}
$("sceneList").addEventListener("click", e => { const b = e.target.closest(".scene-card"); if (b) applyScene(b.dataset.id); });
$("sceneBtn").onclick = () => { if (!$("sceneList").children.length) buildSceneMenu(); $("sceneMenu").showModal(); };
$("sceneDone").onclick = () => $("sceneMenu").close();
$("sceneMenu").addEventListener("click", e => { if (e.target === $("sceneMenu")) $("sceneMenu").close(); });

applyScene(settings.scene || DEFAULT_SCENE);
