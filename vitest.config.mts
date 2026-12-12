import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./", import.meta.url)) },
  },
  test: {
    // Pure logic tests run in Node; component tests opt in to jsdom with a file comment.
    environment: "node",
    include: ["lib/**/*.test.ts", "data/**/*.test.ts", "components/**/*.test.tsx", "content/**/*.test.ts"],
    setupFiles: ["components/__tests__/setup.ts"],
  },
});
