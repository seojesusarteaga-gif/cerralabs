import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// Dominio del sitio. Debe coincidir siempre con SITE_URL de src/config/site.ts.
const SITE = 'https://cerralabs.es';

export default defineConfig({
  site: SITE,

  // Las páginas públicas (19 hoy) se siguen generando como HTML estático. El
  // adaptador existe para las rutas con `prerender = false`: los endpoints de
  // src/pages/api (formularios de contacto, landing y candidaturas, Better
  // Auth y los formularios del panel), el panel de /admin con su login y la
  // landing de campaña /cerrar-mas-ventas.
  output: 'static',
  adapter: vercel(),

  // Sin barra final, para que coincida con `trailingSlash: false` de
  // vercel.json y con el canonical que emite BaseLayout. Antes el sitemap
  // salía con barra y las doce rutas internas redirigían con 308 a su versión
  // canónica, lo que ensucia el informe de cobertura y gasta rastreo.
  trailingSlash: 'never',

  // Fuera del sitemap: las páginas de confirmación (/gracias*) van con
  // noindex, /admin es el panel privado, /cerrar-mas-ventas es la landing de
  // campaña y /casos va con noindex mientras no haya ningún caso publicado:
  // hoy su contenido principal es la explicación de una ausencia.
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/gracias') &&
        !page.includes('/admin') &&
        !page.includes('/cerrar-mas-ventas') &&
        !page.includes('/casos'),
    }),
  ],

  build: {
    inlineStylesheets: 'auto',
  },
});
