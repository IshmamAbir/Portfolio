/* eslint-env node */
const fs = require("node:fs");

fs.cpSync("files", "dist/files", { recursive: true });
// Serve the About route directly on static hosts, including GitHub Pages.
fs.mkdirSync("dist/about", { recursive: true });
fs.copyFileSync("dist/index.html", "dist/about/index.html");
