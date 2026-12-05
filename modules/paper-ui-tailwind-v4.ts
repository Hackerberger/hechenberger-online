import { defineNuxtModule } from 'nuxt/kit'

/**
 * @paper-ui/nuxt installs @nuxtjs/tailwindcss (Tailwind v3) on its own.
 * This project uses Tailwind v4 via @tailwindcss/vite instead, so strip the
 * v3 stylesheet and PostCSS plugins that module injects. Otherwise two
 * Tailwind versions process the same CSS.
 *
 * Nuxt auto-registers files in modules/ after the modules in nuxt.config,
 * so this runs after @paper-ui/nuxt.
 */
export default defineNuxtModule({
  meta: { name: 'paper-ui-tailwind-v4' },
  setup(_options, nuxt) {
    const isLegacyTailwindCss = (entry: string | { src: string }) =>
      (typeof entry === 'string' ? entry : entry.src)
        .replaceAll('\\', '/')
        .endsWith('/tailwindcss/tailwind.css')

    nuxt.options.css = nuxt.options.css.filter(entry => !isLegacyTailwindCss(entry))

    // Registered after @nuxtjs/tailwindcss's own hook, so this runs last
    nuxt.hook('modules:done', () => {
      const plugins = nuxt.options.postcss.plugins as Record<string, unknown>
      delete plugins.tailwindcss
      delete plugins['tailwindcss/nesting']
    })
  },
})
