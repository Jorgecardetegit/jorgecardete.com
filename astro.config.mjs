import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Dominio público: SITE_URL si se define; si no, el de producción que Vercel
// expone al compilar (el dominio propio en cuanto se añada al proyecto).
// Vacío cuenta como sin definir, y sin protocolo se asume https.
const withProtocol = (host) => (/^https?:\/\//.test(host) ? host : `https://${host}`);
const site = withProtocol(
  process.env.SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL || 'jorgecardete.com',
);

export default defineConfig({
  site,
  // Todo se genera en estático; solo las rutas con `prerender = false` (src/pages/api) son funciones.
  adapter: vercel(),
  // El juego vivía en /quest/; los enlaces antiguos siguen funcionando (301 en Vercel).
  redirects: { '/quest': '/juego/' },
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // Lecciones de /aprende/: Markdown con componentes visuales (knowledge/**/*.mdx).
    mdx(),
    sitemap({
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-US' } },
      // Cuadernos personales, landings de campaña y páginas legales fuera del sitemap.
      filter: (page) => !/^\/(en\/)?(aprende\/(?:cine|series)(?:\/|$)|lp\/|privacidad|privacy|cookies|aviso-legal|legal-notice)/.test(new URL(page).pathname),
    }),
  ],
});
