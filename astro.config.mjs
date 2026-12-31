import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
export default defineConfig({ site: 'https://USERNAME.github.io', base: '/mathavi-cloud-devops-lab', integrations: [tailwind()] });
