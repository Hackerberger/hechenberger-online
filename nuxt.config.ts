import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/fonts',
    '@nuxt/eslint',
    '@nuxt/image',
    '@paper-ui/nuxt',
    // + modules/paper-ui-tailwind-v4.ts (auto-registered)
  ],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',
  vite: {
    plugins: [tailwindcss()],
  },
  typescript: {
    tsConfig: {
      compilerOptions: {
        // @paper-ui/nuxt ships .vue sources that don't type-check with this flag
        noUncheckedIndexedAccess: false,
      },
    },
  },
  eslint: {
    config: {
      stylistic: true,
    },
  },
})
