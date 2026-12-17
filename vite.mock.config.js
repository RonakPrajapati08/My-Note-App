// DEV-ONLY config: same app, but Firebase is replaced by in-memory mocks (dev-mock/).
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

const m = (f) => fileURLToPath(new URL(`./dev-mock/${f}`, import.meta.url));

export default defineConfig({
  base: "/My-Note-App/",
  plugins: [react()],
  optimizeDeps: { entries: ["dev-mock/mock-dashboard.html"] }, // do not scan index.html (needs the PWA plugin)
  resolve: {
    alias: {
      "firebase/firestore": m("firestore.js"),
      "firebase/auth": m("auth.js"),
      "firebase/app": m("app.js"),
      "firebase/analytics": m("analytics.js"),
    },
  },
});
