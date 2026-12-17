<template>
  <section id="blog" v-intersect.once="{ handler: onIntersect, options: { rootMargin: '200px' } }" class="section writing-section" aria-labelledby="writing-title">
    <div class="site-container">
      <div class="writing-heading">
        <div>
          <p class="file-label"><span aria-hidden="true">notes/</span><span>{{ $t("writing.eyebrow") }}</span></p>
          <h2 id="writing-title" class="section-heading">{{ $t("writing.title") }}</h2>
          <p class="section-intro">{{ $t("writing.intro") }}</p>
        </div>
        <a class="text-link" :href="profileUrl" target="_blank" rel="noopener noreferrer">
          {{ $t("writing.all_articles") }}
        </a>
      </div>

      <div class="writing-content" :aria-busy="state === 'loading'">
        <p v-if="state === 'loading'" class="writing-state" role="status">
          {{ $t("writing.loading") }}
        </p>
        <div v-else-if="state === 'error'" class="writing-state">
          <p role="status">{{ $t("writing.error") }}</p>
          <v-btn class="mt-4" variant="outlined" color="primary" @click="loadArticles">
            {{ $t("writing.retry") }}
          </v-btn>
        </div>
        <p v-else-if="!popularArticles.length" class="writing-state" role="status">
          {{ $t("writing.empty") }}
        </p>
        <ul v-else class="article-list">
          <li v-for="article in popularArticles" :key="article.id || article.url">
            <a class="article-link" :href="article.url" target="_blank" rel="noopener noreferrer">
              <div class="article-summary">
                <div class="article-thumbnail" aria-hidden="true">
                  <v-img v-if="article.coverImage" :src="article.coverImage" width="100%" height="100%" cover alt="">
                    <template #error><v-icon icon="mdi-image-outline" /></template>
                  </v-img>
                  <v-icon v-else icon="mdi-image-outline" />
                </div>
                <h3>{{ article.title }}</h3>
              </div>
              <div class="article-meta">
                <span class="article-reactions" role="img" :aria-label="$t('writing.reactions', article.reactionCount)">
                  <v-icon icon="mdi-heart-outline" color="primary" size="small" aria-hidden="true" />
                  {{ article.reactionCount }}
                </span>
                <span v-if="article.readingTime">
                  {{ article.readingTime }} {{ $t("blog.min_read") }}
                </span>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>

<script>
import { PortfolioService } from "@/services/portfolio.service";
import { siteInfo } from "@/data/site.data";

export default {
  name: "AppBlog",
  data() {
    return {
      articles: [],
      state: "loading",
      profileUrl: `https://dev.to/${siteInfo.devUsername}`,
    };
  },
  computed: {
    popularArticles() {
      return this.articles.slice(0, 3);
    },
  },
  methods: {
    onIntersect(visible) { if (visible) this.loadArticles(); },
    async loadArticles() {
      this.state = "loading";
      try {
        this.articles = await PortfolioService.getBlogArticles(siteInfo.devUsername);
        this.state = "ready";
      } catch {
        this.state = "error";
      }
    },
  },
};
</script>

<style scoped>
.file-label { display: flex; flex-wrap: wrap; gap: .75rem; }
.file-label > span + span { color: rgb(var(--v-theme-secondary)); }
.writing-heading { display: flex; align-items: end; justify-content: space-between; gap: 24px; margin-bottom: 32px; }
.writing-heading > .text-link { flex-shrink: 0; margin-bottom: 4px; }
.article-list { list-style: none; padding: 0; border-top: 1px solid rgb(var(--v-theme-outline)); }
.article-list li { border-bottom: 1px solid rgb(var(--v-theme-outline)); }
.article-link { display: flex; align-items: center; justify-content: space-between; gap: 32px; padding: 26px 16px; color: rgb(var(--v-theme-on-background)); text-decoration: none; transition: background 150ms ease; }
.article-link:hover { background: rgba(var(--v-theme-on-surface), .025); }
.article-summary { display: flex; align-items: center; gap: 24px; flex: 1; min-width: 0; }
.article-thumbnail { display: grid; place-items: center; flex: 0 0 96px; width: 96px; height: 60px; overflow: hidden; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 6px; background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-secondary)); }
.article-thumbnail :deep(.v-img__error) { display: grid; place-items: center; }
.article-link h3 { max-width: 720px; font-size: 1.1875rem; font-weight: 500; line-height: 1.6; transition: color 150ms ease; }
.article-link:hover h3 { color: rgb(var(--v-theme-primary)); }
.article-meta { display: flex; flex-direction: column; flex-shrink: 0; align-items: end; gap: 4px; color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; }
.article-reactions { display: inline-flex; align-items: center; gap: 6px; }
.writing-state { padding: 32px; border: 1px dashed rgb(var(--v-theme-outline)); border-radius: 8px; background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-secondary)); }
.writing-state > p { margin-bottom: 0; }
@media (max-width: 767px) {
  .writing-heading, .article-link { align-items: start; flex-direction: column; }
  .article-link { gap: 12px; padding: 24px 0; }
  .article-summary { gap: 16px; }
  .article-thumbnail { flex-basis: 70px; width: 70px; height: 44px; }
  .article-meta { flex-direction: row; flex-wrap: wrap; gap: 8px 20px; }
  .writing-state { padding: 24px; }
}
</style>
