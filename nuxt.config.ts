// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },
  modules: ['@pinia/nuxt', "vuetify-nuxt-module"],
  pinia: {
    storesDirs: ['./stores/**'],
  },
  vuetify: {
    moduleOptions: {

      /* module specific options */
    },
    vuetifyOptions: './vuetify.config.ts'
  },
  /* For Nuxt 3.9.0+ */
  features: {
    inlineStyles: false
  },
  vite: {
    vue: {
      // template: {
      //   transformAssetUrls,
      // },
    },
    define: {
      "process.env.DEBUG": false,
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
                  @use "@/assets/sass/abstracts" as *;
            `,
        },
      },
    },
  },
})