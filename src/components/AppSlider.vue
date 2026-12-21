<template>
  <section id="home" class="hero" v-if="user" aria-labelledby="hero-heading">
    <div class="site-container hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">{{ $t("ui.based_in") }}</p>
        <p class="hero-name">{{ user.getLocalizedProperty("fullName") }}</p>
        <h1 id="hero-heading">{{ user.getLocalizedProperty("heroHeadline") }}</h1>
        <p class="hero-summary">{{ user.getLocalizedProperty("heroSummary") }}</p>
        <div class="hero-actions">
          <v-btn color="primary" size="large" href="#project">{{ $t("ui.view_work") }}</v-btn>
          <v-btn variant="outlined" size="large" @click="$emit('open-cv', $event.currentTarget)">{{ $t("ui.view_cv") }}</v-btn>
        </div>
        <div class="hero-links">
          <a v-for="item in professionalSocials" :key="item.title" :href="item.url" target="_blank" rel="noopener noreferrer">{{ item.title }}</a>
        </div>
        <p v-if="user.getLocalizedProperty('aiWorkbench')" class="hero-interest">
          <a href="#ai-workbench">{{ $t("ai_workbench.hero_link") }} <span aria-hidden="true">→</span></a>
        </p>
      </div>
      <div class="profile-panel blueprint-grid">
        <v-tabs :model-value="profileLanguage" class="profile-tabs" :aria-label="$t('blueprint.profile_language')" hide-slider height="52" @update:model-value="setProfileLanguage">
          <v-tab id="profile-tab-go" value="go" class="profile-tab" aria-controls="profile-code-go" :ripple="false" @focus="setProfileLanguage('go')"><span class="code-file-mark" aria-hidden="true">{ }</span>portfolio.go</v-tab>
          <v-tab id="profile-tab-java" value="java" class="profile-tab" aria-controls="profile-code-java" :ripple="false" @focus="setProfileLanguage('java')"><span class="code-file-mark" aria-hidden="true">{ }</span>Portfolio.java</v-tab>
        </v-tabs>
        <div class="profile-code-panels">
          <pre id="profile-code-go" class="profile-code" :class="{ 'is-active': profileLanguage === 'go' }" role="tabpanel" aria-labelledby="profile-tab-go" :aria-hidden="profileLanguage !== 'go'" :tabindex="profileLanguage === 'go' ? 0 : -1"><code><span class="code-keyword">package</span> portfolio

<span class="code-keyword">var</span> profile = <span class="code-keyword">map</span>[string]any{
  <span class="code-key">"name"</span>:  "{{ user.getLocalizedProperty("fullName") }}",
  <span class="code-key">"based"</span>: "{{ $t("blueprint.japan") }}",
  <span class="code-key">"stack"</span>: []string{
    "Go", "Java", "Vue",
  },
}</code></pre>
          <pre id="profile-code-java" class="profile-code" :class="{ 'is-active': profileLanguage === 'java' }" role="tabpanel" aria-labelledby="profile-tab-java" :aria-hidden="profileLanguage !== 'java'" :tabindex="profileLanguage === 'java' ? 0 : -1"><code><span class="code-keyword">package</span> portfolio;

<span class="code-keyword">public class</span> Portfolio {
  <span class="code-keyword">private final</span> String <span class="code-key">name</span> =
      "{{ user.getLocalizedProperty("fullName") }}";
  <span class="code-keyword">private final</span> String <span class="code-key">based</span> = "{{ $t("blueprint.japan") }}";
  <span class="code-keyword">private final</span> String[] <span class="code-key">stack</span> = {
    "Go", "Java", "Vue"
  };
}</code></pre>
        </div>
        <div class="profile-caption"><span class="caption-rule" aria-hidden="true"></span>{{ $t("blueprint.profile_caption") }}</div>
      </div>
    </div>
  </section>
</template>
<script>
import { mapState } from "pinia";
import { useUserStore } from "@/stores/user.store";
import { PortfolioService } from "@/services/portfolio.service";
import { initialProfileLanguage, savePreference } from "@/includes/preferences";
export default {
  name: "AppSlider",
  emits: ["open-cv"],
  data: () => ({ socials: [], profileLanguage: initialProfileLanguage() }),
  computed: {
    ...mapState(useUserStore, ["user"]),
    professionalSocials() { return this.socials.filter(item => ["GitHub", "LinkedIn"].includes(item.title)); },
  },
  methods: {
    setProfileLanguage(value) {
      if (!["go", "java"].includes(value) || value === this.profileLanguage) return;
      this.profileLanguage = value;
      savePreference("portfolio-profile-language", value);
    },
  },
  async created() { this.socials = await PortfolioService.getSocialMediaItems(); },
};
</script>
<style scoped>
.hero { padding-block: 96px 104px; border-bottom: 1px solid rgb(var(--v-theme-outline)); }
.hero-grid { display: grid; grid-template-columns: minmax(0, 1.08fr) minmax(0, 1fr); align-items: center; gap: 64px; }
.hero-copy, .profile-panel { min-width: 0; }
.hero-name { color: rgb(var(--v-theme-secondary)); margin-bottom: 20px; font-size: 1.125rem; }
h1 { font-size: clamp(2.5rem, 4.7vw, 3.75rem); letter-spacing: -.055em; line-height: 1.08; margin-bottom: 28px; text-wrap: balance; }
.hero-summary { max-width: 560px; font-size: 1.0625rem; color: rgb(var(--v-theme-secondary)); line-height: 1.85; margin-bottom: 32px; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 12px; }
.hero-links { display: flex; gap: 24px; margin-top: 28px; }
.hero-links a { color: rgb(var(--v-theme-on-surface)); font-family: var(--font-mono); font-size: .875rem; text-decoration: none; }
.hero-links a:hover { color: rgb(var(--v-theme-primary)); text-decoration: underline; }
.hero-interest { margin: 24px 0 0; font-family: var(--font-mono); font-size: .875rem; line-height: 1.8; }
.hero-interest a { text-decoration-thickness: 1px; }
.profile-panel { border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; overflow: hidden; position: relative; }
.profile-tabs { border-bottom: 1px solid rgb(var(--v-theme-outline)); background: rgb(var(--v-theme-surface)); }
.profile-tab { padding-inline: 12px; min-width: 0; font-family: var(--font-mono); font-size: .8125rem; letter-spacing: 0; text-transform: none; border-bottom: 2px solid transparent; }
.profile-tab :deep(.v-btn__content) { gap: 8px; }
.profile-tab + .profile-tab { border-left: 1px solid rgb(var(--v-theme-outline)); }
.profile-tab:last-child { border-right: 1px solid rgb(var(--v-theme-outline)); }
.profile-tab.v-tab--selected { color: rgb(var(--v-theme-primary)); background-color: rgba(0, 0, 0, 0.06); border-bottom-color: currentColor; }
.profile-tab:focus-visible, .profile-code:focus-visible { outline-offset: -4px; }
.code-file-mark { color: rgb(var(--v-theme-primary)); }
.profile-code-panels { display: grid; }
.profile-code { grid-area: 1 / 1; min-width: 0; visibility: hidden; padding: 32px 24px; margin: 0; font-family: var(--font-mono); font-size: .875rem; line-height: 2; white-space: pre-wrap; overflow-wrap: anywhere; }
.profile-code.is-active { visibility: visible; }
.profile-code code { font: inherit; }
.code-keyword { color: rgb(var(--v-theme-primary)); font-weight: 500; }
.code-key { color: rgb(var(--v-theme-secondary)); }
.profile-caption { display: flex; gap: 12px; align-items: center; padding: 16px 24px; font-family: var(--font-mono); font-size: .875rem; color: rgb(var(--v-theme-secondary)); border-top: 1px solid rgb(var(--v-theme-outline)); background: rgb(var(--v-theme-surface)); }
.caption-rule { display: block; width: 24px; height: 3px; flex: 0 0 24px; background: rgb(var(--v-theme-accent)); }
@media (max-width: 959px) {
  .hero { padding-block: 64px 72px; }
  .hero-grid { gap: 32px; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  h1 { font-size: 2.75rem; }
  .profile-code { padding: 24px 20px; }
}
@media (max-width: 699px) {
  .hero-grid { grid-template-columns: minmax(0, 1fr); gap: 40px; }
  h1 { font-size: clamp(2.25rem, 7vw, 3rem); max-width: 600px; }
  .hero-summary, .hero-name { font-size: 1rem; }
  .profile-caption { padding-inline: 20px; }
}
</style>
