import { siteIdentity } from "../../../../shared/site/site.mjs";
export function resolvePortfolioUrl(value) { return (value || siteIdentity.portfolioUrl).replace(/\/?$/, "/"); }

export { default as cvUrl } from "../../../../files/cv/ishmam_cv.pdf?url";
