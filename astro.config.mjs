import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    site: 'https://lgsekara1.github.io',
    build: { format: 'file' },
    vite: { plugins: [tailwindcss()] },
});
