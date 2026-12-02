<template>
  <main id="main-content" tabindex="-1">
    <app-slider @open-cv="$emit('open-cv', $event)" />
    <app-projects />
    <app-job-experience />
    <app-ai-workbench />
    <app-blog />
    <app-contact @open-cv="$emit('open-cv', $event)" />
  </main>
</template>
<script>
import AppSlider from "@/components/AppSlider.vue";
import AppProjects from "@/components/AppProjects.vue";
import AppJobExperience from "@/components/AppJobExperience.vue";
import AppAiWorkbench from "@/components/AppAiWorkbench.vue";
import AppBlog from "@/components/AppBlog.vue";
import AppContact from "@/components/AppContact.vue";
export default {
  name: "HomeView",
  components: { AppSlider, AppProjects, AppJobExperience, AppAiWorkbench, AppBlog, AppContact },
  emits: ["open-cv"],
};
</script>
