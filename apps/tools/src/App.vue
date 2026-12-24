<template>
  <v-app>
    <a class="skip-link" :href="$router.resolve(backToTop).href" @click.prevent="$router.push(backToTop)">{{ $t('ui.skip_content') }}</a>
    <site-header :navigation="navigation" :home="{ href: portfolioUrl + '#home' }" :brand-name="identity.shortName" :brand-logo="brandLogo" :tools-origin="toolsOrigin" :dark="dark" @toggle-theme="toggleTheme" />
    <v-main tag="div"><router-view /></v-main>
    <site-footer :owner-name="identity.fullName" :email="identity.email" :socials="socials" :back-to-top="backToTop" @open-cv="openCv" />
    <PdfViewer v-if="cvLoaded" v-model="showCv" :pdf-path="cvUrl" :activator="cvActivator" />
  </v-app>
</template>
<script>
import { defineAsyncComponent } from "vue";
import SiteFooter from "../../../shared/ui/SiteFooter.vue";
import SiteHeader from "../../../shared/ui/SiteHeader.vue";
import { brandLogos } from "../../../shared/ui/assets.js";
import { buildNavigation } from "../../../shared/site/navigation.mjs";
import { siteIdentity, siteInfo, socialItems } from "../../../shared/site/site.mjs";
import { resolvePortfolioUrl, cvUrl } from "./includes/shell";
import { savePreference } from "./includes/preferences";
export default {
  name: "ToolsApp",
  components: { SiteHeader, SiteFooter, PdfViewer: defineAsyncComponent(() => import("../../../shared/ui/PdfViewer.vue")) },
  data: () => ({ identity: siteIdentity, portfolioUrl: resolvePortfolioUrl(import.meta.env.VITE_PORTFOLIO_URL), toolsOrigin: window.location.origin, socials: socialItems.filter(item => ["GitHub", "LinkedIn"].includes(item.title)), cvUrl, showCv: false, cvLoaded: false, cvActivator: null }),
  computed: {
    backToTop() { return { path: this.$route.path, query: this.$route.query, hash: "#main-content" }; },
    dark() { return this.$vuetify.theme.current.dark; },
    brandLogo() { return brandLogos[this.dark ? "dark" : "light"]; },
    navigation() { return buildNavigation({ app: "tools", portfolioUrl: this.portfolioUrl, toolsOrigin: this.toolsOrigin, blogUrl: siteInfo.blogUrl, routeName: this.$route.name,
      labels: Object.fromEntries(["work", "experience", "ai_workbench", "about", "tools", "blog", "contact"].map(id => [id, this.$t("ui." + id)])) }); },
  },
  watch: {
    "$i18n.locale": { immediate: true, handler(locale) { document.documentElement.lang = locale; savePreference("tools-locale", locale); this.updateMetadata(); } },
    "$route.name": { immediate: true, handler() { this.updateMetadata(); } },
    "$vuetify.theme.name": { immediate: true, handler(theme) { document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "dark" ? "#0B1625" : "#FCFBF8"); } },
  },
  methods: {
    openCv(activator) { this.cvActivator = activator; this.cvLoaded = true; this.showCv = true; },
    toggleTheme() { const theme = this.dark ? "light" : "dark"; this.$vuetify.theme.change(theme); savePreference("tools-theme", theme); },
    updateMetadata() {
      const section = ({ "not-found": "missing", "json-formatter": "json_formatter", "case-converter": "case_converter" })[this.$route.name] || "directory";
      document.title = this.$t(section + ".page_title");
      document.querySelector('meta[name="description"]')?.setAttribute("content", this.$t(section + (section === "directory" ? ".intro" : ".description")));
    },
  },
};
</script>
