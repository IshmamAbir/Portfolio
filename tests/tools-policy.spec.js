const assert = require("node:assert/strict");
const { test } = require("node:test");

test("tools lint enforces the same Options API and browser boundaries", async () => {
  const { ESLint } = await import("eslint");
  const eslint = new ESLint();
  const [invalid] = await eslint.lintText('<script>export default {setup() { fetch("/api"); }}</script>', { filePath: "apps/tools/src/views/Invalid.vue" });
  assert.ok(invalid.errorCount >= 2);
  const [valid] = await eslint.lintText('<script>export default {mounted() { document.title = "Tools"; }}</script>', { filePath: "apps/tools/src/views/ValidView.vue" });
  assert.equal(valid.errorCount, 0, JSON.stringify(valid.messages));
});

test("shared shell enforces Options API and browser request boundaries", async () => {
  const { ESLint } = await import("eslint");
  const eslint = new ESLint();
  const [invalid] = await eslint.lintText('<script>export default {setup() { fetch("/api"); }}</script>', { filePath: "shared/ui/Invalid.vue" });
  assert.ok(invalid.messages.some(message => message.ruleId === "no-restricted-syntax"));
  assert.ok(invalid.messages.some(message => message.ruleId === "no-restricted-globals"));
  const [valid] = await eslint.lintText('<script>export default {mounted() { document.title = "Tools"; }}</script>', { filePath: "shared/ui/ValidView.vue" });
  assert.equal(valid.errorCount, 0, JSON.stringify(valid.messages));
});
