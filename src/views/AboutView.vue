<template>
  <main id="main-content" tabindex="-1">
    <app-skills-certification-achievements />
    <app-education />
  </main>
</template>

<script>
import AppSkillsCertificationAchievements from "@/components/AppSkillsCertificationAchievements.vue";
import AppEducation from "@/components/AppEducation.vue";

export default {
  name: "AboutView",
  components: { AppSkillsCertificationAchievements, AppEducation },
};
</script>
