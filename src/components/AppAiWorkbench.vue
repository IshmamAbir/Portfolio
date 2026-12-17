<template>
  <section v-if="workbench" class="section ai-workbench" aria-labelledby="ai-workbench">
    <div class="site-container">
      <div class="section-header">
        <div>
          <p class="file-label"><span aria-hidden="true">ai-workbench.md</span><span>{{ $t("ai_workbench.eyebrow") }}</span></p>
          <h2 id="ai-workbench" class="section-heading" tabindex="-1">{{ $t("ai_workbench.title") }}</h2>
          <p class="section-intro">{{ workbench.introduction }}</p>
        </div>
      </div>

      <figure v-intersect="startFlow" class="agent-flow blueprint-grid" :class="{ 'flow-entered': flowEntered, 'flow-paused': flowPaused }">
        <figcaption>
          <span>{{ $t("agent_flow.caption") }}</span>
          <v-btn class="flow-toggle" variant="text" size="small" :icon="flowPaused ? 'mdi-play' : 'mdi-pause'" :aria-label="$t(flowPaused ? 'agent_flow.resume' : 'agent_flow.pause')" :title="$t(flowPaused ? 'agent_flow.resume' : 'agent_flow.pause')" @click="flowPaused = !flowPaused" />
        </figcaption>
        <ol class="flow-stages">
          <li v-for="(step, index) in flowSteps" :key="step.key" :style="{ '--signal-delay': `${index * (6 / flowSteps.length)}s` }">
            <span class="flow-node">
              <v-icon :icon="step.icon" size="18" aria-hidden="true" />
              <span>{{ $t("agent_flow." + step.key) }}</span>
            </span>
            <span v-if="index < flowSteps.length - 1" class="flow-connector" aria-hidden="true" />
          </li>
        </ol>
        <p class="flow-note">{{ $t("agent_flow.controls") }}</p>
        <p class="flow-note flow-feedback">{{ $t("agent_flow.feedback") }}</p>
      </figure>

      <ol class="workbench-areas blueprint-grid">
        <li v-for="(area, index) in workbench.areas" :key="area.id" class="workbench-area">
          <span class="area-number" aria-hidden="true">{{ String(index + 1).padStart(2, "0") }}</span>
          <h3>{{ area.title }}</h3>
          <p class="area-description">{{ area.description }}</p>
          <ul class="workbench-tools">
            <li v-for="tool in area.tools" :key="tool"><v-chip>{{ tool }}</v-chip></li>
          </ul>
        </li>
      </ol>

      <div v-if="workbench.practices?.length" class="workbench-practices" aria-labelledby="ai-practices">
        <h3 id="ai-practices">{{ $t("ai_workbench.practices_title") }}</h3>
        <p class="practices-intro">{{ $t("ai_workbench.practices_intro") }}</p>
        <v-expansion-panels variant="accordion" multiple class="practices-list">
          <v-expansion-panel v-for="practice in workbench.practices" :key="practice.id" elevation="0">
            <v-expansion-panel-title>{{ practice.title }}</v-expansion-panel-title>
            <v-expansion-panel-text>
              <p class="practice-description">{{ practice.description }}</p>
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </div>
    </div>
  </section>
</template>

<script>
import { mapState } from "pinia";
import { useUserStore } from "@/stores/user.store";

export default {
  name: "AppAiWorkbench",
  data: () => ({
    flowEntered: false,
    flowPaused: false,
    flowSteps: [
      { key: "goal", icon: "mdi-code-braces" },
      { key: "context", icon: "mdi-file-document-outline" },
      { key: "agent", icon: "mdi-robot-outline" },
      { key: "tools", icon: "mdi-wrench-outline" },
      { key: "verify", icon: "mdi-check-circle-outline" },
      { key: "review", icon: "mdi-check" },
    ],
  }),
  computed: {
    ...mapState(useUserStore, ["user"]),
    workbench() { return this.user?.getLocalizedProperty("aiWorkbench"); },
  },
  methods: {
    startFlow(isIntersecting) { this.flowEntered = isIntersecting; },
  },
};
</script>

<style scoped>
.file-label { display: flex; flex-wrap: wrap; gap: .75rem; }
.file-label > span + span { color: rgb(var(--v-theme-secondary)); }
.agent-flow { margin: 0; padding: 24px 32px; border: 1px solid rgb(var(--v-theme-outline)); border-bottom: 0; border-radius: 8px 8px 0 0; }
.agent-flow figcaption { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 20px; color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; }
.flow-toggle { flex-shrink: 0; }
.flow-stages { display: flex; align-items: center; padding: 0; margin: 0; list-style: none; }
.flow-stages > li { display: flex; flex: 1; align-items: center; min-width: 0; }
.flow-stages > li:last-child { flex: 0 1 auto; }
.flow-node { display: inline-flex; align-items: center; gap: 10px; min-width: 0; padding: 10px 14px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 4px; background: rgb(var(--v-theme-surface)); color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; line-height: 1.5; overflow-wrap: anywhere; }
.flow-node .v-icon { flex-shrink: 0; color: inherit; }
.flow-connector { position: relative; flex: 1; min-width: 24px; height: 1px; background: rgb(var(--v-theme-outline)); }
.flow-connector::after { content: ""; position: absolute; top: 50%; left: 0; width: 5px; height: 5px; border-radius: 50%; background: rgb(var(--v-theme-primary)); transform: translate(-50%, -50%); opacity: 0; }
.flow-entered .flow-connector::after { animation: agent-signal 6s ease-in-out var(--signal-delay) infinite; }
.flow-entered .flow-node { animation: agent-node 6s steps(1, end) var(--signal-delay) infinite; }
.flow-paused .flow-node, .flow-paused .flow-connector::after { animation-play-state: paused; }
.flow-note { margin-top: 20px; color: rgb(var(--v-theme-secondary)); font-size: .875rem; line-height: 1.8; }
.flow-feedback { margin-top: 4px; }
@keyframes agent-node {
  0% { border-color: rgb(var(--v-theme-primary)); color: rgb(var(--v-theme-primary)); }
  20%, 100% { border-color: rgb(var(--v-theme-outline)); color: rgb(var(--v-theme-secondary)); }
}
@keyframes agent-signal {
  0% { left: 0; opacity: 0; }
  4% { left: 0; opacity: .8; }
  20% { left: 100%; opacity: .8; }
  20.01%, 100% { left: 100%; opacity: 0; }
}
.workbench-areas { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); padding: 0; margin: 0; list-style: none; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; overflow: hidden; }
.agent-flow + .workbench-areas { border-radius: 0 0 8px 8px; }
.workbench-area { display: flex; flex-direction: column; align-items: start; min-width: 0; padding: 32px; }
.workbench-area + .workbench-area { border-left: 1px solid rgb(var(--v-theme-outline)); }
.area-number { margin-bottom: 24px; color: rgb(var(--v-theme-primary)); font-family: var(--font-mono); font-size: .875rem; }
.workbench-area h3 { margin-bottom: 12px; font-size: 1.125rem; line-height: 1.5; }
.area-description { margin-bottom: 24px; color: rgb(var(--v-theme-secondary)); line-height: 1.8; }
.workbench-tools { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; padding: 0; list-style: none; }
.workbench-tools li { min-width: 0; }
.workbench-tools :deep(.v-chip) { max-width: 100%; height: auto; min-height: 26px; padding-block: 3px; white-space: normal; overflow-wrap: anywhere; }
.workbench-practices { margin-top: 40px; }
.workbench-practices h3 { font-size: 1.125rem; line-height: 1.5; }
.practices-intro { max-width: 76ch; margin: 12px 0 24px; color: rgb(var(--v-theme-secondary)); line-height: 1.8; }
.practices-list { border-top: 1px solid rgb(var(--v-theme-outline)); }
.practices-list :deep(.v-expansion-panel) { background: transparent; color: rgb(var(--v-theme-on-surface)); border-bottom: 1px solid rgb(var(--v-theme-outline)); }
.practices-list :deep(.v-expansion-panel-title) { min-height: 64px; padding: 20px 0; font-size: 1rem; line-height: 1.6; gap: 16px; }
.practices-list :deep(.v-expansion-panel-text__wrapper) { padding: 0 0 24px; }
.practice-description { max-width: 76ch; color: rgb(var(--v-theme-secondary)); line-height: 1.8; }
@media (max-width: 959px) {
  .workbench-areas { grid-template-columns: minmax(0, 1fr); }
  .workbench-area + .workbench-area { border-left: 0; border-top: 1px solid rgb(var(--v-theme-outline)); }
  .flow-stages { flex-direction: column; align-items: stretch; }
  .flow-stages > li { flex-direction: column; align-items: stretch; }
  .flow-node { align-self: start; }
  .flow-connector { flex: none; min-width: 0; width: 1px; height: 40px; margin-left: 23px; }
  .flow-connector::after { left: 50%; top: 0; }
  .flow-entered .flow-connector::after { animation-name: agent-signal-vertical; }
  @keyframes agent-signal-vertical {
    0% { top: 0; opacity: 0; }
    4% { top: 0; opacity: .8; }
    20% { top: 100%; opacity: .8; }
    20.01%, 100% { top: 100%; opacity: 0; }
  }
}
@media (max-width: 599px) {
  .agent-flow { padding: 24px; }
  .workbench-area { padding: 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .flow-entered .flow-node, .flow-entered .flow-connector::after { animation: none !important; }
  .flow-toggle { display: none; }
}
</style>
