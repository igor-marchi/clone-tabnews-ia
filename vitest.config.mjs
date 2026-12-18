import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
    globalSetup: ["tests/global-setup.js"],
    // O build e a subida do servidor acontecem no globalSetup, antes dos testes.
    hookTimeout: 300_000,
    testTimeout: 30_000,
  },
});
