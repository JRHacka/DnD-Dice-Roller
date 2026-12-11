// Tavern Table · figures.js
// Small SVG drawing helpers, used by the scene kit (scenekit.js) to draw its light sources: torches, fires, lamps,
// windows and magic. Light comes from the left, so shapes have a lit left half and a shaded right half.

/* ---------- Drawing helpers ---------- */
const pts = (...p) => p.map(q => q.join(",")).join(" ");
const P = (points, fill, extra = "") => `<polygon points="${points}" fill="${fill}"${extra}/>`;
function tone(hexColor, k) {                     // k < 1 darker, k > 1 lighter
  const c = hex(hexColor).map(v => Math.max(0, Math.min(255, Math.round(k > 1 ? v + (255 - v) * (k - 1) : v * k))));
  return "#" + c.map(v => v.toString(16).padStart(2, "0")).join("");
}
// A trapezoid centered on cx, from width w0 at y0 to width w1 at y1, lit on the left
function trap(cx, y0, w0, y1, w1, c) {
  const a = [cx - w0 / 2, y0], b = [cx + w0 / 2, y0], br = [cx + w1 / 2, y1], bl = [cx - w1 / 2, y1];
  return P(pts(a, [cx, y0], [cx, y1], bl), c) + P(pts([cx, y0], b, br, [cx, y1]), tone(c, 0.76));
}
// A faceted "round" shape: an n-sided polygon, lit on the left
function gem(cx, cy, r, c, n = 8, rot = 0) {
  const v = Array.from({ length: n }, (_, i) => { const a = rot + (i / n) * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * r, cy + Math.sin(a) * r]; });
  // corners go clockwise from the top, so the second half of the list (plus the top corner) is the left side
  const left = v.slice(Math.floor(n / 2)).concat([v[0]]);
  return P(pts(...v), tone(c, 0.78)) + P(pts(...left), c);
}
const rect = (x, y, w, h, c, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"${extra}/>`;
const glowDot = (cx, cy, r, c, o = 0.55) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" opacity="${o}" filter="url(#blur)"/>`;

/* ---------- Flames (animated by the .sf class in scenes.css) ---------- */
function flameShape(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">` +
    glowDot(0, -8, 14, "#ff9a2e", 0.45) +
    `<path d="M0 -26 C3 -18 9 -14 8 -6 C7 1 3 3 0 3 C-4 3 -8 0 -8 -6 C-8 -12 -3 -14 -2 -20 C-1 -16 0 -15 1 -14 C0 -18 0 -22 0 -26Z" fill="#ff7a1a"/>` +
    `<path d="M0 -14 C2 -9 5 -6 4 -2 C4 1 2 2 0 2 C-2 2 -4 1 -4 -2 C-4 -6 -1 -9 0 -14Z" fill="#ffd25a"/></g>`;
}
