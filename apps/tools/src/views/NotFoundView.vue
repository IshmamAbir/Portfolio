<template>
  <main id="main-content" class="section missing" aria-labelledby="missing-title">
    <div class="site-container">
      <p class="not-found-code">404</p>
      <h1 id="missing-title" class="section-heading" tabindex="-1">{{ $t('missing.title') }}</h1>
      <p class="section-intro">{{ $t('missing.description') }}</p>
      <v-btn class="home-link" color="primary" size="large" :to="{ name: 'directory' }">{{ $t('missing.back') }}</v-btn>
    </div>
  </main>
</template>
<script>export default { name: "ToolsNotFoundView" };</script>
<style scoped>
.missing { display: flex; align-items: center; min-height: 60vh; }
.not-found-code { margin-bottom: 16px; color: rgb(var(--v-theme-primary)); font-family: var(--font-mono); font-size: clamp(4rem, 12vw, 7rem); line-height: 1; }
.home-link { margin-top: 32px; }
</style>
