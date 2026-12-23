import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    site: 'https://lgsekara1.github.io',
    build: { format: 'file' },
    integrations: [
        sitemap({
            // Astro reports extensionless routes even with the file build format.
            serialize(item) {
                const url = new URL(item.url);
                if (url.pathname !== '/' && !url.pathname.endsWith('.html')) {
                    url.pathname = url.pathname.replace(/\/$/, '') + '.html';
                }
                return { ...item, url: url.href };
            },
        }),
    ],
    vite: { plugins: [tailwindcss()] },
});
