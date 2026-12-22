<template>
  <site-header :navigation="navigation" :home="{ to: { name: 'home', hash: '#home' } }" :brand-name="identity.shortName" :brand-logo="brandLogo" :tools-origin="toolsUrl" :dark="dark" @toggle-theme="toggleTheme" />
</template>
<script>
import SiteHeader from "../../shared/ui/SiteHeader.vue";
import { brandLogos } from "../../shared/ui/assets.js";
import { siteIdentity, siteInfo } from "../../shared/site/site.mjs";
import { buildNavigation } from "../../shared/site/navigation.mjs";
import { savePreference } from "@/includes/preferences";
export default {
  name: "AppHeader",
  components: { SiteHeader },
  data: () => ({ identity: siteIdentity }),
  computed: {
    dark() { return this.$vuetify.theme.current.dark; },
    toolsUrl() { return import.meta.env.VITE_TOOLS_URL || siteInfo.toolsUrl; },
    brandLogo() { return brandLogos[this.dark ? "dark" : "light"]; },
    navigation() {
      return buildNavigation({ app: "portfolio", toolsOrigin: this.toolsUrl, blogUrl: siteInfo.blogUrl, routeName: this.$route.name,
        labels: Object.fromEntries(["work", "experience", "ai_workbench", "about", "tools", "blog", "contact"].map(id => [id, this.$t("ui." + id)])) });
    },
  },
  methods: {
    toggleTheme() { const theme = this.dark ? "light" : "dark"; this.$vuetify.theme.change(theme); savePreference("portfolio-theme", theme); },
  },
};
</script>
