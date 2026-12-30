// Builds the static site into dist/.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { defineTheme, renderMasthead } from "subzerodev-platform-ui-masthead";
import { darkTheme, ecosystem, ecosystemLabel } from "subzerodev-platform-ui-masthead/presets/subzerodev";
import { tools } from "./tools.mjs";

const address = "https://hosting.subzerodev.com/";
const overview = "The five tools SubZeroDev hosts for itself: monitoring, Git, containers, chat and notes.";

const theme = defineTheme({ ...darkTheme.tokens, spaceInlineInset: "0" });
if (!theme.ok) throw new Error(JSON.stringify(theme.errors));

const main = (path) => `https://subzerodev.com/${path}`;
const masthead = renderMasthead({
  brand: { text: "SubZeroDev", href: main("") },
  meta: "Professional uncertainty since 2026.",
  slogan: "Well… Why not?",
  ecosystem,
  labels: { ecosystem: ecosystemLabel, localNav: "Site navigation" },
  localNav: [
    ["", "Effortless Action"], ["ecosystem/", "The Echo System"], ["in-the-wild/", "In the Wild"],
    ["contamination/", "Contamination"], ["testimonials/", "Testimonials"], ["consulting/", "Consulting"],
    ["investors/", "For Investors"], ["contact/", "Contact"],
  ].map(([path, label]) => ({ href: main(path), label })),
  theme: theme.value,
});
if (!masthead.ok) throw new Error(JSON.stringify(masthead.errors));

const css = masthead.value.css + readFileSync(new URL("site.css", import.meta.url), "utf8");
const icon = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#111113"/><text x="16" y="23" text-anchor="middle" font-family="ui-monospace, monospace" font-size="22" fill="#F3F1EC">0</text></svg>');

const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const link = (href, text) => `<a class="link" href="${href}">${escape(text)}</a>`;
const list = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const footer = [
  [main(""), "SubZeroDev.com"],
  ["https://blog.subzerodev.com/", "Journal"],
  ["https://portfolio.subzerodev.com/", "Portfolio"],
  ["https://github.com/The-Running-Dev?tab=repositories", "Projects"],
  [main("contact/"), "Get in Touch"],
];

function page({ title, description, content }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(title)}</title>
<meta name="description" content="${escape(description)}">
<meta name="theme-color" content="#111113">
<link rel="canonical" href="${address}">
<meta property="og:type" content="website">
<meta property="og:title" content="${escape(title)}">
<meta property="og:description" content="${escape(description)}">
<meta property="og:url" content="${address}">
<link rel="icon" href="${icon}">
<style>${css}</style>
</head>
<body>
<div class="page">
${masthead.value.html}
<p class="section-title">Hosting</p>
<main class="stack">${content}</main>
<hr class="rule">
<footer class="bar"><p>Trust us… It&#x27;ll be fine. Or not.</p><nav aria-label="Footer links">${footer.map(([href, text]) => link(href, text)).join("")}</nav></footer>
</div>
</body>
</html>
`;
}

const section = (tool) => `<section class="tool stack" id="${tool.id}"><h2>${tool.heading ?? `${tool.title}: ${tool.name}`}</h2><p>${escape(tool.line)}</p>${list(tool.does.map(escape))}<p class="note">Who can open it: ${escape(tool.open)}</p><p>${tool.links.map(([text, href]) => link(href, text)).join("<br>")}</p></section>`;

const content = `<h1>Running It Ourselves</h1>
<p>Five tools SubZeroDev hosts on its own server. Uptime Kuma, Gitea, Portainer and Chatwoot are other people's products, and this page describes how they are run here. The notes system is our own workflow.</p>
<nav class="section-tabs" aria-label="Tools">${tools.map((tool) => `<a href="#${tool.id}">${tool.tab}</a>`).join("")}</nav>
<figure class="map" aria-label="Every tool runs on one server, reached through a Cloudflare tunnel">
<div class="box">You</div><div class="down" aria-hidden="true">↓</div>
<div class="box">Cloudflare: tunnel, and a sign-in for private screens</div><div class="down" aria-hidden="true">↓</div>
<div class="server"><strong>One server, each tool in its own containers</strong>${tools.map((tool) => `<div class="box">${tool.name}</div>`).join("")}</div>
</figure>
${tools.map(section).join("\n")}`;

const out = new URL("dist/", import.meta.url);
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
writeFileSync(new URL("index.html", out), page({ title: "SubZeroDev | Hosting", description: overview, content }));
writeFileSync(new URL("404.html", out), page({
  title: "SubZeroDev | Not Found",
  description: "That page is not here.",
  content: `<h1>Not Here</h1><p>That page does not exist.</p><p>${link("/", "Hosting")}</p>`,
}).replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex"><base href="/">'));
writeFileSync(new URL("robots.txt", out), `User-agent: *\nAllow: /\nSitemap: ${address}sitemap.xml\n`);
writeFileSync(new URL("sitemap.xml", out),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${address}</loc></url>\n</urlset>\n`);
console.log("1 page written to dist/");
