<template>
  <site-footer :owner-name="identity.fullName" :email="user?.email || ''" :socials="professionalSocials" :back-to-top="backToTop" @open-cv="$emit('open-cv', $event)" />
</template>
<script>
import SiteFooter from "../../shared/ui/SiteFooter.vue";
import { siteIdentity } from "../../shared/site/site.mjs";
import { mapState } from "pinia";
import { useUserStore } from "@/stores/user.store";
import { PortfolioService } from "@/services/portfolio.service";
export default {
  name: "AppFooter",
  components: { SiteFooter },
  emits: ["open-cv"],
  data: () => ({ socials: [], identity: siteIdentity }),
  computed: {
    ...mapState(useUserStore, ["user"]),
    professionalSocials() { return this.socials.filter(item => ["GitHub", "LinkedIn"].includes(item.title)); },
    backToTop() {
      if (this.$route.name === "not-found") {
        return { path: this.$route.path, query: this.$route.query, hash: "#main-content" };
      }
      return this.$route.name === "about"
        ? { name: "about", hash: "#about" }
        : { name: "home", hash: "#home" };
    },
  },
  async created() { this.socials = await PortfolioService.getSocialMediaItems(); },
};
</script>
