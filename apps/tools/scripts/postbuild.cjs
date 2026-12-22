const fs = require("node:fs");
const path = require("node:path");
function prepareToolsSite(root) {
  const dist = path.join(root, "dist");
  const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  fs.writeFileSync(path.join(dist, "404.html"), html.replace(/<meta property="og:url"[^>]*>\s*/g, ""), "utf8");
  fs.writeFileSync(path.join(dist, "CNAME"), "tools.example-portfolio.com\n", "utf8");
  fs.writeFileSync(path.join(dist, ".nojekyll"), "", "utf8");
  fs.cpSync(path.join(root, "../../public/fonts"), path.join(dist, "fonts"), { recursive: true });
}
module.exports = { prepareToolsSite };
if (require.main === module) prepareToolsSite(path.resolve(__dirname, ".."));
