const sections = { work: "#project", experience: "#experience", ai_workbench: "#ai-workbench", blog: "#blog", contact: "#contacts" };

export function buildNavigation({ app, portfolioUrl, toolsOrigin, blogUrl, routeName, labels }) {
  const base = app === "tools" ? portfolioUrl.replace(/\/?$/, "/") : "";
  return ["work", "experience", "ai_workbench", "about", "tools", "blog", "contact"]
    .filter(id => id !== "tools" || app === "tools" || toolsOrigin)
    .map(id => {
      let destination;
      if (id === "tools") destination = { href: new URL("/", toolsOrigin).href };
      else if (id === "blog" && blogUrl) destination = { href: blogUrl };
      else if (app === "tools") destination = { href: new URL(id === "about" ? "about" : sections[id], base).href };
      else destination = { to: id === "about" ? { name: "about" } : { name: "home", hash: sections[id] } };
      return { id, label: labels[id], active: app === "tools" ? id === "tools" : id === "about" && routeName === "about", ...destination };
    });
}
