import { defineConfig } from "cypress";

export default defineConfig({
  video: true,
  viewportWidth: 1050,
  viewportHeight: 650,
  e2e: {
    baseUrl: "http://localhost:4174",
    supportFile: false,
  },
});
