import { readFile, writeFile, rm } from "node:fs/promises";
import { render } from "../.prerender/entry-server.js";

const index = new URL("../dist/index.html", import.meta.url);
const html = await readFile(index, "utf8");
const body = render();
if (!body.includes("Inovação científica") || !body.includes("Ensaios celulares") || !body.includes("Dúvidas frequentes")) {
  throw new Error("Pré-renderização incompleta.");
}
if (!html.includes('<div id="root"></div>')) throw new Error("Elemento raiz ausente.");
let result = html.replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
if (process.env.VERCEL_ENV === "preview") {
  result = result.replace("</head>", '<meta name="robots" content="noindex,follow"></head>');
  await writeFile(new URL("../dist/sitemap.xml", import.meta.url), '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"></urlset>');
  await writeFile(new URL("../dist/robots.txt", import.meta.url), "User-agent: *\nAllow: /\n");
}
await writeFile(index, result);
await rm(new URL("../.prerender", import.meta.url), { recursive: true, force: true });
