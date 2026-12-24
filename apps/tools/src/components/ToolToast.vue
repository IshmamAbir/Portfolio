<template>
  <v-snackbar
    v-if="notification"
    :key="version"
    v-model="visible"
    class="tool-toast"
    :class="'tool-toast--' + notification.tone"
    location="top right"
    :timeout="3000"
    :transition="false"
    :content-props="{ 'aria-hidden': 'true' }"
  >
    {{ $t(notification.key, notification.params || {}) }}
  </v-snackbar>
</template>

<script>
// Pair this visual feedback with the tool's persistent, accessible status region.
export default {
  name: "ToolToast",
  props: {
    notification: { type: Object, default: null },
  },
  data: () => ({ visible: false, version: 0 }),
  watch: {
    notification: {
      immediate: true,
      handler(notification) {
        this.version++;
        this.visible = Boolean(notification);
      },
    },
  },
};
</script>

<style scoped>
.tool-toast { --toast-accent: var(--v-theme-success); margin: 16px; }
.tool-toast--error { --toast-accent: var(--v-theme-error); }
.tool-toast :deep(.v-snackbar__wrapper) {
  width: 360px;
  min-width: 0;
  max-width: calc(100vw - 32px);
  border: 1px solid rgb(var(--v-theme-outline));
  border-inline-start: 4px solid rgb(var(--toast-accent));
  border-radius: 8px;
  background: rgb(var(--v-theme-surface));
  color: rgb(var(--v-theme-on-surface));
  /* No controls or hover pause: close three seconds after each notification. */
  pointer-events: none;
}
.tool-toast :deep(.v-snackbar__content) { line-height: 1.6; overflow-wrap: anywhere; }
</style>
