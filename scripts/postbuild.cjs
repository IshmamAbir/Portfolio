const fs = require("node:fs");

fs.cpSync("files", "dist/files", { recursive: true });
// Serve the About route directly on static hosts, including GitHub Pages.
fs.mkdirSync("dist/about", { recursive: true });
fs.copyFileSync("dist/index.html", "dist/about/index.html");
// GitHub Pages serves this shell with HTTP 404 at the original missing URL.
// Vue Router then renders the localized catch-all view without redirecting.
fs.copyFileSync("dist/index.html", "dist/404.html");
