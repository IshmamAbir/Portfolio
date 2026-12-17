/**
 * Prepares the Vite build for static hosting. npm runs this automatically after
 * `npm run build`; run from the repository root after dist/index.html exists.
 *
 * Copies files/ (including project images and the CV) into dist/files/, creates
 * dist/about/index.html for direct About visits with its own Open Graph URL,
 * and creates dist/404.html without the homepage's Open Graph URL. GitHub Pages
 * serves that 404 shell at the requested URL so Vue Router can show the missing
 * page. Generated HTML is written as UTF-8; the homepage is left unchanged.
 */
const fs = require("node:fs");

fs.cpSync("files", "dist/files", { recursive: true });
const html = fs.readFileSync("dist/index.html", "utf8");
// Serve the About route directly on static hosts, including GitHub Pages.
fs.mkdirSync("dist/about", { recursive: true });
const aboutHtml = html.replace(/(<meta property="og:url" content=")([^"]+)(")/, (_match, before, url, after) => `${before}${new URL("about/", url).href}${after}`);
fs.writeFileSync("dist/about/index.html", aboutHtml, "utf8");
// GitHub Pages serves this shell with HTTP 404 at the original missing URL.
// Vue Router then renders the localized catch-all view without redirecting.
fs.writeFileSync("dist/404.html", html.replace(/<meta property="og:url"[^>]*>\s*/, ""), "utf8");
