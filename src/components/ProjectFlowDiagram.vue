<template>
  <figure
    v-if="flow"
    v-intersect="onIntersect"
    class="project-diagram blueprint-grid"
    :class="{ 'flow-running': entered && !paused }"
    :aria-labelledby="`architecture-${project.id}`"
  >
    <figcaption class="diagram-header">
      <span :id="`architecture-${project.id}`">{{ $t("blueprint.architecture") }}</span>
      <v-btn
        class="flow-toggle"
        variant="text"
        size="small"
        :icon="paused ? 'mdi-play' : 'mdi-pause'"
        :aria-label="`${$t(paused ? 'agent_flow.resume' : 'agent_flow.pause')}: ${project.name}`"
        :title="$t(paused ? 'agent_flow.resume' : 'agent_flow.pause')"
        @click="paused = !paused"
      />
    </figcaption>

    <div class="diagram-body">
      <p class="diagram-scenario">{{ flow.scenario }}</p>
      <div class="diagram-legend">
        <span><v-icon icon="mdi-arrow-down" size="16" aria-hidden="true" />{{ $t("blueprint.request") }}</span>
        <span class="result-key"><v-icon icon="mdi-arrow-up" size="16" aria-hidden="true" />{{ $t("blueprint.result") }}</span>
      </div>

      <div class="main-flow">
        <div class="return-track" :style="signalStyle(flow.nodes.length)" aria-hidden="true">
          <v-icon icon="mdi-chevron-up" size="16" />
          <span class="return-signal" />
        </div>
        <ol class="diagram-stages">
          <li v-for="(node, index) in flow.nodes" :key="index" :style="signalStyle(index)">
            <div class="diagram-node">
              <v-icon :icon="node.icon" size="20" aria-hidden="true" />
              <div><strong>{{ node.name }}</strong><span>{{ node.detail }}</span></div>
            </div>
            <div v-if="index < flow.nodes.length - 1" class="diagram-transfer">
              <v-icon icon="mdi-chevron-down" size="16" aria-hidden="true" />
              <span>{{ node.transfer }}</span>
            </div>
          </li>
        </ol>
      </div>

      <p class="diagram-response"><v-icon icon="mdi-arrow-up" size="16" aria-hidden="true" />{{ flow.response }}</p>
      <ul v-if="flow.outcomes" class="diagram-outcomes" :aria-label="$t('blueprint.outcomes')">
        <li v-for="outcome in flow.outcomes" :key="outcome.name">
          <v-icon :icon="outcome.icon" size="18" aria-hidden="true" />{{ outcome.name }}
        </li>
      </ul>

      <div v-if="flow.background" class="background-flow">
        <p class="background-trigger"><v-icon icon="mdi-source-branch" size="18" aria-hidden="true" />{{ flow.background.trigger }}</p>
        <ol class="background-stages">
          <li v-for="(node, index) in flow.background.nodes" :key="index" :style="signalStyle(flow.nodes.length + index)">
            <div class="diagram-node">
              <v-icon :icon="node.icon" size="20" aria-hidden="true" />
              <div><strong>{{ node.name }}</strong><span>{{ node.detail }}</span></div>
            </div>
            <span v-if="index < flow.background.nodes.length - 1" class="background-connector" aria-hidden="true">
              <v-icon icon="mdi-chevron-right" size="16" />
            </span>
          </li>
        </ol>
      </div>
    </div>
    <a class="diagram-source" :href="project.architectureSource" target="_blank" rel="noopener noreferrer">{{ $t("blueprint.source_note") }}</a>
  </figure>
</template>

<script>
import { ProjectClass } from "@/model/Project.model";

export default {
  name: "ProjectFlowDiagram",
  props: { project: { type: ProjectClass, required: true } },
  data: () => ({ entered: false, paused: false }),
  computed: {
    flow() { return this.project.getLocalizedProperty("architecture"); },
  },
  methods: {
    onIntersect(isIntersecting) { this.entered = isIntersecting; },
    signalStyle(index) { return { "--signal-delay": `calc(var(--flow-duration) / 7 * ${index})` }; },
  },
};
</script>

<style scoped>
.project-diagram {
  /* Seven stages fill the longest flow; change this to scale the whole cycle. */
  --flow-duration: 7s;
  --flow-color: var(--v-theme-primary);
  margin: 0; min-width: 0; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 8px; overflow: hidden;
}
.diagram-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 60px; padding: 10px 24px; border-bottom: 1px solid rgb(var(--v-theme-outline)); background: rgb(var(--v-theme-surface)); font-size: .9375rem; font-weight: 600; }
.flow-toggle { flex-shrink: 0; }
.diagram-body { padding: 24px; }
.diagram-scenario { margin-bottom: 12px; font-size: .9375rem; line-height: 1.6; }
.diagram-legend { display: flex; flex-wrap: wrap; gap: 8px 20px; margin-bottom: 18px; color: rgb(var(--v-theme-secondary)); font-size: .875rem; }
.diagram-legend > span { display: inline-flex; align-items: center; gap: 5px; }
.diagram-legend .v-icon { color: rgb(var(--v-theme-primary)); }
.diagram-legend .result-key .v-icon { color: rgb(var(--v-theme-secondary)); }
.main-flow { position: relative; padding-left: 32px; }
.diagram-stages, .background-stages { list-style: none; padding: 0; margin: 0; }
.diagram-node { display: flex; align-items: center; gap: 12px; position: relative; min-height: 64px; padding: 12px 14px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 4px; background: rgb(var(--v-theme-surface)); animation: project-node var(--flow-duration) steps(1, end) var(--signal-delay) infinite; }
.diagram-node > .v-icon { flex-shrink: 0; color: rgb(var(--flow-color)); }
.diagram-node > div { min-width: 0; }
.diagram-node strong, .diagram-node span { display: block; overflow-wrap: anywhere; }
.diagram-node strong { font-size: .9375rem; font-weight: 500; line-height: 1.5; }
.diagram-node span { margin-top: 2px; color: rgb(var(--v-theme-secondary)); font-family: var(--font-mono); font-size: .875rem; line-height: 1.5; }
.diagram-transfer { display: flex; align-items: center; position: relative; min-height: 38px; padding: 7px 0 7px 46px; font-size: .875rem; line-height: 1.5; color: rgb(var(--v-theme-secondary)); }
.diagram-transfer::before { content: ""; position: absolute; top: 0; bottom: 0; left: 23px; width: 1px; background: rgb(var(--v-theme-outline)); }
.diagram-transfer > .v-icon { position: absolute; bottom: -2px; left: 15px; color: rgb(var(--v-theme-primary)); }
.diagram-transfer::after, .background-connector::after { content: ""; position: absolute; width: 5px; height: 5px; border-radius: 50%; background: rgb(var(--flow-color)); opacity: 0; }
.diagram-transfer::after { top: 0; left: 21px; animation: project-signal-down var(--flow-duration) ease-in-out var(--signal-delay) infinite; }
.return-track { position: absolute; top: 32px; bottom: 32px; left: 5px; width: 20px; border-left: 1px dashed rgb(var(--v-theme-secondary)); }
.return-track::before, .return-track::after { content: ""; position: absolute; width: 20px; height: 1px; border-top: 1px dashed rgb(var(--v-theme-secondary)); }
.return-track::before { top: 0; }
.return-track::after { bottom: 0; }
.return-track > .v-icon { position: absolute; top: 3px; left: -8px; color: rgb(var(--v-theme-secondary)); }
.return-signal { position: absolute; left: -3px; width: 5px; height: 5px; border-radius: 50%; background: rgb(var(--v-theme-secondary)); opacity: 0; animation: project-signal-up var(--flow-duration) ease-in-out var(--signal-delay) infinite; }
.diagram-response { display: flex; align-items: baseline; gap: 8px; margin-top: 16px; color: rgb(var(--v-theme-secondary)); font-size: .875rem; line-height: 1.6; }
.diagram-response > .v-icon { flex-shrink: 0; }
.diagram-outcomes { display: flex; flex-wrap: wrap; gap: 8px; list-style: none; padding: 0; margin: 16px 0 0; }
.diagram-outcomes li { display: flex; align-items: center; gap: 7px; padding: 8px 10px; border: 1px solid rgb(var(--v-theme-outline)); border-radius: 4px; background: rgb(var(--v-theme-surface)); font-size: .875rem; }
.background-flow { --flow-color: var(--v-theme-secondary); margin-top: 20px; padding-top: 16px; border-top: 1px dashed rgb(var(--v-theme-secondary)); }
.background-trigger { display: flex; align-items: baseline; gap: 8px; margin-bottom: 14px; color: rgb(var(--v-theme-secondary)); font-size: .875rem; line-height: 1.6; }
.background-trigger > .v-icon { flex-shrink: 0; }
.background-stages { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.background-stages > li { position: relative; min-width: 0; }
.background-stages .diagram-node { height: 100%; padding: 10px; flex-direction: column; align-items: start; gap: 8px; }
.background-stages .diagram-node strong { font-size: .875rem; }
.background-connector { position: absolute; top: 26px; left: 100%; width: 20px; height: 1px; border-top: 1px dashed rgb(var(--v-theme-secondary)); }
.background-connector > .v-icon { position: absolute; right: -5px; top: -9px; color: rgb(var(--v-theme-secondary)); }
.background-connector::after { left: 0; top: -3px; animation: project-signal-right var(--flow-duration) ease-in-out var(--signal-delay) infinite; }
.diagram-source { display: flex; align-items: center; min-height: 44px; padding: 0 24px 16px; color: rgb(var(--v-theme-secondary)); font-size: .875rem; text-underline-offset: .2em; }
.project-diagram .diagram-node, .project-diagram .diagram-transfer::after, .project-diagram .return-signal, .project-diagram .background-connector::after { animation-play-state: paused; }
.flow-running .diagram-node, .flow-running .diagram-transfer::after, .flow-running .return-signal, .flow-running .background-connector::after { animation-play-state: running; }
@keyframes project-node {
  0% { border-color: rgb(var(--flow-color)); }
  14.2857%, 100% { border-color: rgb(var(--v-theme-outline)); }
}
@keyframes project-signal-down {
  0% { top: 0; opacity: 0; }
  2.8571% { top: 0; opacity: .9; }
  14.2857% { top: 100%; opacity: .9; }
  14.286%, 100% { top: 100%; opacity: 0; }
}
@keyframes project-signal-up {
  0% { top: 100%; opacity: 0; }
  2.8571% { top: 100%; opacity: .9; }
  28.5714% { top: 0; opacity: .9; }
  28.572%, 100% { top: 0; opacity: 0; }
}
@keyframes project-signal-right {
  0% { left: 0; opacity: 0; }
  2.8571% { left: 0; opacity: .9; }
  14.2857% { left: 100%; opacity: .9; }
  14.286%, 100% { left: 100%; opacity: 0; }
}
@media (max-width: 959px) {
  .diagram-header { padding-inline: 20px; }
  .diagram-body { padding: 20px; }
  .diagram-source { padding-inline: 20px; }
  .background-stages { grid-template-columns: minmax(0, 1fr); gap: 24px; }
  .background-stages .diagram-node { flex-direction: row; align-items: center; gap: 12px; padding: 12px 14px; }
  .background-connector { top: 100%; left: 23px; height: 24px; width: 1px; border-top: 0; border-left: 1px dashed rgb(var(--v-theme-secondary)); }
  .background-connector > .v-icon { top: auto; bottom: -5px; left: -9px; right: auto; transform: rotate(90deg); }
  .background-connector::after { left: -3px; top: 0; animation-name: project-signal-down; }
}
@media (max-width: 599px) {
  .diagram-header { padding-inline: 16px; }
  .diagram-body { padding: 20px 16px; }
  .diagram-node { padding: 12px; gap: 10px; }
  .diagram-source { padding-inline: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .project-diagram .diagram-node, .project-diagram .diagram-transfer::after, .project-diagram .return-signal, .project-diagram .background-connector::after { animation: none; }
  .flow-toggle { display: none; }
}
</style>
