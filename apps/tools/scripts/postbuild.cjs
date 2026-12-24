const fs = require("node:fs");
const path = require("node:path");
const { json_formatter, case_converter } = require("../src/locales/en.json");
const escapeHtml = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function prepareToolsSite(root) {
  const dist = path.join(root, "dist");
  const html = fs.readFileSync(path.join(dist, "index.html"), "utf8");
  fs.writeFileSync(path.join(dist, "404.html"), html.replace(/<meta property="og:url"[^>]*>\s*/g, ""), "utf8");
  for (const [route, copy] of [["json-formatter", json_formatter], ["case-converter", case_converter]]) {
    const feature = html
      .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(copy.page_title)}</title>`)
      .replace(/(<meta name="description" content=")[^"]*(">)/, `$1${escapeHtml(copy.description)}$2`)
      .replace(/(<meta property="og:url" content="[^"]*\/)(">)/, `$1${route}/$2`);
    fs.mkdirSync(path.join(dist, route), { recursive: true });
    fs.writeFileSync(path.join(dist, route, "index.html"), feature, "utf8");
  }
  fs.writeFileSync(path.join(dist, "CNAME"), "tools.example-portfolio.com\n", "utf8");
  fs.writeFileSync(path.join(dist, ".nojekyll"), "", "utf8");
  fs.cpSync(path.join(root, "../../public/fonts"), path.join(dist, "fonts"), { recursive: true });
}
module.exports = { prepareToolsSite };
if (require.main === module) prepareToolsSite(path.resolve(__dirname, ".."));
