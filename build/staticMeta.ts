import fs from "node:fs";
import path from "node:path";
import type { Plugin, ResolvedConfig } from "vite";
import { PAGE_META } from "../src/config/pageMeta";
import { BASE_URL } from "../src/config/constants";
import { PERSON } from "../src/config/person";

interface Meta {
  title: string;
  description: string;
  ogImage?: string;
  ogType?: string;
}

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function setContent(html: string, attr: "name" | "property", key: string, value: string) {
  const tag = new RegExp(`(<meta[^>]*\\b${attr}="${key}"[^>]*\\bcontent=")[^"]*(")`);
  if (!tag.test(html)) throw new Error(`static-meta: <meta ${attr}="${key}"> not found in index.html`);
  return html.replace(tag, (_, start, end) => start + escapeHtml(value) + end);
}

function render(template: string, route: string, meta: Meta) {
  const url = BASE_URL + route;
  const image = meta.ogImage
    ? new URL(meta.ogImage, BASE_URL).href
    : `${BASE_URL}/og-image.png`;

  let html = template.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(meta.title)}</title>`);
  html = setContent(html, "name", "description", meta.description);
  html = setContent(html, "property", "og:type", meta.ogType ?? "website");
  html = setContent(html, "property", "og:title", meta.title);
  html = setContent(html, "property", "og:description", meta.description);
  html = setContent(html, "property", "og:image", image);
  html = setContent(html, "name", "twitter:title", meta.title);
  html = setContent(html, "name", "twitter:description", meta.description);
  html = setContent(html, "name", "twitter:image", image);

  // data-rh lets react-helmet replace these instead of duplicating them.
  return html.replace(
    "</head>",
    () =>
      `  <link data-rh="true" rel="canonical" href="${url}" />\n` +
      `    <meta data-rh="true" property="og:url" content="${url}" />\n  </head>`,
  );
}

/** Writes dist/<route>/index.html so crawlers that skip JavaScript get each page's own preview. */
export function staticMeta(): Plugin {
  let config: ResolvedConfig;
  return {
    name: "static-meta",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    // Crawlers that skip JavaScript still learn who the site is about.
    transformIndexHtml: () => [
      {
        tag: "script",
        attrs: { type: "application/ld+json" },
        children: JSON.stringify({ "@context": "https://schema.org", ...PERSON }),
        injectTo: "head",
      },
    ],
    closeBundle() {
      const outDir = path.resolve(config.root, config.build.outDir);
      const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      for (const [route, meta] of Object.entries(PAGE_META)) {
        // Hosts differ on which of the two they serve for a URL without a trailing slash.
        const page = render(template, route, meta);
        const dir = path.join(outDir, route);
        fs.mkdirSync(dir, { recursive: true });
        fs.writeFileSync(path.join(dir, "index.html"), page);
        fs.writeFileSync(`${dir}.html`, page);
      }
    },
  };
}
