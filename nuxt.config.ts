// https://nuxt.com/docs/api/configuration/nuxt-config
import tsconfigPaths from "vite-tsconfig-paths";
import { fileURLToPath } from "url";

const rootDir = fileURLToPath(new URL("./", import.meta.url));
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "@vueuse/nuxt",
    "@nuxt/fonts",
    "@nuxt/image",
    "@pinia/nuxt",
    "dayjs-nuxt",
    "nuxt-typed-router",
    "nuxt-file-storage",
    "@prisma/nuxt",
  ],
  fileStorage: {
    mount: "/storage",
  },

  prisma: {
    autoSetupPrisma: true,
  },
  fonts: {
    families: [{ name: "montserrat", provider: "google" }],
  },
  css: [rootDir + "/assets/scss/global.scss"],
  vite: {
    plugins: [tsconfigPaths()],
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: ` @use "${rootDir}/assets/scss/_vars.scss" as *;
          @use "${rootDir}/assets/scss/_mixins.scss" as *;`,
        },
      },
    },
  },
});
