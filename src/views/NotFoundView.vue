<template>
  <main id="main-content" class="section not-found" tabindex="-1" aria-labelledby="not-found-title">
    <div class="site-container">
      <p class="not-found-code">404</p>
      <h1 id="not-found-title" class="section-heading">{{ $t("not_found.title") }}</h1>
      <p class="section-intro">{{ $t("not_found.description") }}</p>
      <v-btn class="home-link" color="primary" size="large" :to="{ name: 'home' }">
        {{ $t("not_found.home") }}
      </v-btn>
    </div>
  </main>
</template>

<script>
export default {
  name: "NotFoundView",
};
</script>

<style scoped>
.not-found { display: flex; align-items: center; min-height: 60vh; }
.not-found-code { margin-bottom: 16px; color: rgb(var(--v-theme-primary)); font-family: var(--font-mono); font-size: clamp(4rem, 12vw, 7rem); line-height: 1; }
.home-link { margin-top: 32px; }
</style>
