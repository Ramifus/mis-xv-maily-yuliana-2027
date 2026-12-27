// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// La vista previa de WhatsApp necesita la dirección completa del sitio.
// Vercel la entrega sola al publicar; la otra es la de respaldo.
const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? 'mis-xv-maily-yuliana-2027.vercel.app';

export default defineConfig({
  site: `https://${dominio}`,
  vite: {
    plugins: [tailwindcss()]
  }
});
