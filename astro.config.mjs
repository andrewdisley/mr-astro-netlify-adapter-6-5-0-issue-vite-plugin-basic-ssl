// @ts-check
import netlify from '@astrojs/netlify';
import basicSsl from '@vitejs/plugin-basic-ssl';
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    adapter: netlify(),
    vite: {
        plugins: [basicSsl()],
        server: { https: true },
    },
});
