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
