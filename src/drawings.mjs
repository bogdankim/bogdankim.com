// Small SVG drawings used by the stylesheet.
const svg = (w, h, body, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"${extra}>${body}</svg>`;

const weave = svg(8, 8, `<linearGradient id="a" x2="0" y2="1"><stop stop-color="#bdbac7"/><stop offset="1" stop-color="#a5a2b1"/></linearGradient><path fill="#aaa7b6" d="M0 0h8v8H0z"/><path fill="url(#a)" d="M0 0h4v4H0z"/><path fill="url(#a)" d="M4 4h4v4H4z"/>`);

// The open item in the side menu, joined to the panel on its right
const tab = svg(178, 62, `<path fill="#f0eff3" d="M178 0h-2q0 12-12 12H22q-10 0-10 10v18q0 10 10 10h142q12 0 12 12h2z"/><path fill="none" stroke="#b9addc" stroke-width="2" d="M172 0q0 8-8 8H22Q8 8 8 22v18q0 14 14 14h142q8 0 8 8"/>`);

// The curve on each side of the open tab on phones
const corner = svg(10, 10, `<path fill="#41257e" d="M0 0h4q0 6 6 6V10H0z"/><path fill="none" stroke="#b9addc" stroke-width="2" d="M4 0q0 6 6 6"/><path fill="#f0eff3" d="M0 0q0 10 10 10H0z"/>`);

const x = svg(9, 9, `<path stroke="#fff" stroke-width="2" d="m0 0 9 9m0-9-9 9"/>`);

// Garage: roller door and a checkered floor in perspective
function scene({ w, h, floor, rows, tile, grow, door, slat, frame }) {
  const scale = (h - floor) / rows.at(-1);
  let tiles = "";
  for (let r = 0; r < rows.length - 1; r++) {
    const [top, bottom] = [rows[r], rows[r + 1]];
    const at = (i, y) => `${+(w / 2 + i * (tile + grow * y)).toFixed(1)} ${+(floor + y * scale).toFixed(1)}`;
    for (let i = -10; i < 10; i++) if ((i + r) % 2) tiles += `M${at(i, top)}L${at(i + 1, top)} ${at(i + 1, bottom)} ${at(i, bottom)}z`;
  }
  const [dx, dy, dw] = door;
  return svg(w, h, `<linearGradient id="w" x2="0" y2="1"><stop stop-color="#3a2470"/><stop offset="1" stop-color="#5f43a3"/></linearGradient><linearGradient id="s" x2="0" y2="1"><stop stop-color="#8f8b9e"/><stop offset=".2" stop-color="#6d697c"/><stop offset=".85" stop-color="#5e5a6d"/><stop offset=".95" stop-color="#363243"/></linearGradient><pattern id="p" width="${w}" height="${slat}" y="${dy + frame}" patternUnits="userSpaceOnUse"><path fill="url(#s)" d="M0 0h${w}v${slat}H0z"/></pattern><path fill="url(#w)" d="M0 0h${w}v${h}H0z"/><path fill="#241345" d="M${dx} ${dy}h${dw}V${floor}H${dx}z"/><path fill="url(#p)" d="M${dx + frame} ${dy + frame}h${dw - 2 * frame}V${floor}H${dx + frame}z"/><path fill="#b7b4c2" d="M0 ${floor}h${w}V${h}H0z"/><path fill="#3b364a" d="${tiles}"/>`, ` preserveAspectRatio="none"`);
}

export const drawings = {
  weave,
  tab,
  corner,
  x,
  scene: scene({ w: 672, h: 312, floor: 176, rows: [0, 9, 21, 37, 57, 80], tile: 46, grow: 0.75, door: [46, 21, 580], slat: 19, frame: 5 }),
  "scene-narrow": scene({ w: 326, h: 200, floor: 106, rows: [0, 7, 16, 27, 41, 58], tile: 26, grow: 0.6, door: [10, 14, 306], slat: 13, frame: 4 }),
};
