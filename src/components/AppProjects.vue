<template>
  <section id="project" class="section" aria-labelledby="work-heading">
    <div class="site-container">
      <div class="section-header">
        <div>
          <p class="eyebrow">{{ $t("work.eyebrow") }}</p>
          <h2 id="work-heading" class="section-heading">{{ $t("work.title") }}</h2>
          <p class="section-intro">{{ $t("work.intro") }}</p>
        </div>
      </div>

      <div class="featured-projects">
        <article v-for="item in featuredProjects" :key="item.id" v-intersect.once="{ handler: (visible) => visible && loadStars(item), options: { rootMargin: '200px' } }" class="featured-project">
          <div class="project-copy">
            <p class="project-kind">{{ getProjectType(item.projectType) }}</p>
            <h3>{{ item.name }}</h3>
            <p class="project-summary">{{ item.getLocalizedProperty("summary") }}</p>
            <p class="project-approach">{{ item.getLocalizedProperty("problem") }}</p>
            <ul class="technology-list" :aria-label="$t('work.technologies')">
              <li v-for="technology in item.technologyUsed" :key="technology">{{ technology }}</li>
            </ul>
            <div class="project-actions">
              <button type="button" class="text-link project-details" @click="openProject(item, $event)">
                {{ $t("work.details") }}
                <span class="d-sr-only">: {{ item.name }}</span>
              </button>
              <a class="text-link repository-link" :href="item.url" target="_blank" rel="noopener noreferrer">
                {{ $t("work.repository") }}
                <span class="d-sr-only">: {{ item.name }}</span>
              </a>
              <span v-if="item.starCount !== null" class="project-stars" role="img" :aria-label="$t('work.stars', item.starCount)">
                <v-icon icon="mdi-star-outline" color="primary" size="small" aria-hidden="true" />
                {{ item.starCount }}
              </span>
            </div>
          </div>

          <ProjectFlowDiagram :project="item" />
        </article>
      </div>

      <div class="project-toggle">
        <v-btn variant="outlined" color="primary" :aria-expanded="showAll" aria-controls="other-projects" @click="showAll = !showAll">
          {{ $t(showAll ? "work.show_less" : "work.show_all") }}
        </v-btn>
      </div>

      <div v-if="showAll" id="other-projects" class="more-projects">
        <h3 class="more-heading">{{ $t("work.more_title") }}</h3>
        <div class="other-projects-grid">
          <article v-for="item in otherProjects" :key="item.id" v-intersect.once="{ handler: (visible) => visible && loadStars(item), options: { rootMargin: '200px' } }" class="archive-project">
            <img v-if="item.imgUrl" :src="assetUrl(item.imgUrl)" alt="" loading="lazy" class="project-image" />
            <div class="archive-project-content">
              <p class="project-kind">{{ getProjectType(item.projectType) }}</p>
              <h3>{{ item.name }}</h3>
              <p class="project-summary">{{ item.getLocalizedProperty("summary") }}</p>
              <div class="project-actions">
                <button type="button" class="text-link project-details" @click="openProject(item, $event)">
                  {{ $t("work.details") }}
                  <span class="d-sr-only">: {{ item.name }}</span>
                </button>
                <span v-if="item.starCount !== null" class="project-stars" role="img" :aria-label="$t('work.stars', item.starCount)">
                  <v-icon icon="mdi-star-outline" color="primary" size="small" aria-hidden="true" />
                  {{ item.starCount }}
                </span>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
    <ProjectPopup v-model="showProject" :project-data="projectData" :activator="projectActivator" />
  </section>
</template>

<script>
import { assetUrl } from "@/includes/assets";
import { PortfolioService } from "@/services/portfolio.service";
import ProjectPopup from "./ProjectPopup.vue";
import ProjectFlowDiagram from "./ProjectFlowDiagram.vue";

export default {
  name: "AppProjects",
  components: { ProjectPopup, ProjectFlowDiagram },
  data() {
    return { projectList: [], projectData: null, projectActivator: null, showProject: false, showAll: false };
  },
  computed: {
    featuredProjects() {
      return this.projectList.filter((item) => item.featured).sort((a, b) => a.featuredOrder - b.featuredOrder);
    },
    otherProjects() { return this.projectList.filter((item) => !item.featured); },
  },
  async created() {
    this.projectList = await PortfolioService.getProjects();
  },
  methods: {
    async loadStars(project) {
      project.starCount = await PortfolioService.getProjectStarCount(project.url);
    },
    assetUrl,
    getProjectType(code) { return this.$t(`project_type.${code.toLowerCase()}`); },
    openProject(item, event) {
      this.projectData = item;
      this.projectActivator = event.currentTarget;
      this.showProject = true;
    },
  },
};
</script>

<style scoped>
.featured-projects { border-top: 1px solid rgb(var(--v-theme-outline)); }
.featured-project {
  content-visibility: auto;
  contain-intrinsic-size: auto 800px;
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
  align-items: center;
  gap: 64px;
  padding-block: 48px;
  border-bottom: 1px solid rgb(var(--v-theme-outline));
}
.project-kind {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 20px;
  color: rgb(var(--v-theme-secondary));
  font-family: var(--font-mono);
  font-size: .875rem;
}
.featured-project h3 { font-size: clamp(1.5rem, 2.6vw, 2rem); letter-spacing: -.035em; margin-bottom: 20px; }
.project-summary { color: rgb(var(--v-theme-on-surface)); margin-bottom: 16px; line-height: 1.8; }
.project-approach { color: rgb(var(--v-theme-secondary)); font-size: .9375rem; margin-bottom: 24px; }
.technology-list { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 0 0 24px; }
.technology-list li { font-family: var(--font-mono); font-size: .875rem; padding: 3px 8px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 4px; }
.project-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 24px; }
.project-stars { display: inline-flex; align-items: center; gap: 6px; color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; }
.project-details, .repository-link { display: inline-flex; align-items: center; min-height: 44px; text-align: start; color: rgb(var(--v-theme-primary)); cursor: pointer; text-decoration: underline; font-size: .9375rem; }
.project-toggle { margin-top: 32px; }
.more-projects { padding-top: 40px; }
.more-heading { margin-bottom: 24px; font-size: 1.25rem; }
.other-projects-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; }
.archive-project { display: flex; flex-direction: column; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; overflow: hidden; background: rgb(var(--v-theme-surface)); }
.project-image { width: 100%; aspect-ratio: 16 / 10; object-fit: cover; object-position: top; border-bottom: 1px solid rgb(var(--v-theme-outline)); }
.archive-project-content { display: flex; flex-direction: column; align-items: start; flex: 1; padding: 24px; }
.archive-project h3 { font-size: 1.25rem; margin-bottom: 16px; }
.archive-project .project-kind { margin-bottom: 12px; }
.archive-project .project-actions { margin-top: auto; }
@media (max-width: 959px) {
  .featured-project { gap: 32px; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .other-projects-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 767px) {
  .featured-project { grid-template-columns: minmax(0, 1fr); gap: 28px; padding-block: 32px; contain-intrinsic-size: auto 1300px; }
}
@media (max-width: 599px) {
  .other-projects-grid { grid-template-columns: minmax(0, 1fr); gap: 16px; }
}
</style>
