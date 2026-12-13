import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://Maurezg7.github.io',
  base: '/portfolio/',
  compressHTML: true,
  // Todo el CSS va en el HTML: el primer pintado no espera otro pedido y, como el router precarga
  // el HTML al pasar el mouse por un enlace, cada página llega completa en ese único pedido.
  build: { inlineStylesheets: 'always' },
  // Ningún script en línea: el ClientRouter espera a los módulos en línea con un
  // <script src="data:..."> que la política de seguridad (CSP) bloquea con razón.
  vite: { build: { assetsInlineLimit: 0 } },
});
