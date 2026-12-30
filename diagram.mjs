// The front-page picture, drawn twice: left to right for wide screens, top to bottom for phones.
import { tools } from "./tools.mjs";

const drawings = {
  monitoring: '<path d="M3 34H17L24 16L35 50L43 27L48 34H61"/>',
  git: '<circle cx="18" cy="13" r="7"/><circle cx="18" cy="51" r="7"/><circle cx="47" cy="20" r="7"/><path d="M18 20V44M47 27C47 40 34 40 19 43"/>',
  containers: '<path d="M6 36H24V54H6ZM24 36H42V54H24ZM42 36H60V54H42ZM15 18H33V36H15ZM33 18H51V36H33Z"/>',
  chat: '<path d="M8 10H56V44H30L17 56V44H8Z"/><path d="M20 27H20.1M32 27H32.1M44 27H44.1"/>',
  notes: '<path d="M14 6H40L52 18V58H14ZM40 6V18H52M22 30H44M22 39H44M22 48H35"/>',
};

const captions = { notes: "Decision record" };

const art = {
  you: '<circle cx="32" cy="20" r="11"/><path d="M10 56C10 32 54 32 54 56"/>',
  cloud: '<path d="M18 50C3 50 3 30 18 30C20 12 45 12 47 27C63 27 63 50 47 50Z"/>',
};

const icon = (drawing, x, y) => `<g class="ink" transform="translate(${x} ${y})">${drawing}</g>`;
const text = (className, x, y, value, anchor = "middle") => `<text class="${className}" x="${x}" y="${y}" text-anchor="${anchor}">${value}</text>`;
const tile = (x, y, width, height) => `<rect class="tile" x="${x}" y="${y}" width="${width}" height="${height}" rx="12"/>`;
const server = (x, y, width, height) => `<rect class="server" x="${x}" y="${y}" width="${width}" height="${height}" rx="16"/>`;

const wide = () => `<svg class="wide" viewBox="0 0 1204 300" aria-hidden="true">
${icon(art.you, 20, 112)}${text("name", 52, 204, "You")}
<path class="ink" d="M96 144H162M152 136L162 144L152 152"/>
${icon(art.cloud, 208, 110)}${text("name", 240, 204, "Cloudflare")}${text("small", 240, 230, "Tunnel, and sign-in")}${text("small", 240, 250, "for private screens")}
<path class="ink" d="M318 144H384M374 136L384 144L374 152"/>
${server(396, 24, 806, 252)}${text("small", 799, 62, "One server, each tool in its own containers")}
${tools.map(({ id, name, tab }, i) => { const x = 414 + i * 155; return `${tile(x, 84, 147, 172)}${icon(drawings[id], x + 42, 102)}${text("name", x + 74, 204, name)}${text("small", x + 74, 232, captions[id] ?? tab)}`; }).join("")}
</svg>`;

const narrow = () => {
  const height = 396 + tools.length * 80;
  return `<svg class="narrow" viewBox="0 0 360 ${height}" aria-hidden="true">
${icon(art.you, 148, 0)}${text("name", 180, 84, "You")}
<path class="ink" d="M180 96V126M172 118L180 126L188 118"/>
${icon(art.cloud, 148, 132)}${text("name", 180, 214, "Cloudflare")}${text("small", 180, 238, "Tunnel, and sign-in for private screens")}
<path class="ink" d="M180 250V280M172 272L180 280L188 272"/>
${server(2, 290, 356, height - 292)}${text("small", 180, 322, "One server,")}${text("small", 180, 342, "each tool in its own containers")}
${tools.map(({ id, name, tab }, i) => { const y = 360 + i * 80; return `${tile(18, y, 324, 70)}<g transform="translate(34 ${y + 9}) scale(0.82)"><g class="ink">${drawings[id]}</g></g>${text("name", 108, y + 31, name, "start")}${text("small", 108, y + 54, captions[id] ?? tab, "start")}`; }).join("")}
</svg>`;
};

export const diagram = () =>
  `<figure class="picture" role="img" aria-label="Every tool runs on one server, reached through a Cloudflare tunnel: ${tools.map(({ name, tab }) => `${name} for ${tab.toLowerCase()}`).join(", ")}">${wide()}${narrow()}</figure>`;
