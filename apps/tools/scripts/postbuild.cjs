const fs = require("node:fs");
const path = require("node:path");
const { json_formatter: formatter } = require("../src/locales/en.json");
const escapeHtml = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function prepareToolsSite(root) {
  const dist = path.join(root, "dist");
  const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  fs.writeFileSync(path.join(dist, "404.html"), html.replace(/<meta property="og:url"[^>]*>\s*/g, ""), "utf8");
  const feature = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(formatter.page_title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(">)/, `$1${escapeHtml(formatter.description)}$2`)
    .replace(/(<meta property="og:url" content="[^"]*\/)(">)/, "$1json-formatter/$2");
  fs.mkdirSync(path.join(dist, "json-formatter"), { recursive: true });
  fs.writeFileSync(path.join(dist, "json-formatter/index.html"), feature, "utf8");
  fs.writeFileSync(path.join(dist, "CNAME"), "tools.example-portfolio.com\n", "utf8");
  fs.writeFileSync(path.join(dist, ".nojekyll"), "", "utf8");
  fs.cpSync(path.join(root, "../../public/fonts"), path.join(dist, "fonts"), { recursive: true });
}
module.exports = { prepareToolsSite };
if (require.main === module) prepareToolsSite(path.resolve(__dirname, ".."));
