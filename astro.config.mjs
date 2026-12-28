import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: 'https://haploidjs.github.io/',
    integrations: [
        starlight({
            title: 'Haploid',
            description: 'High-Concurrency. Multi-Instances. Micro-Frontend.',
            logo: { src: './src/assets/logo.svg', replacesTitle: true },
            customCss: ['./src/custom.css'],
            editLink: {
                baseUrl: 'https://github.com/HaploidJS/haploidjs.github.io/edit/main/',
            },
            social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/HaploidJS/haploid' }],
            locales: {
                root: { label: 'English', lang: 'en' },
                zh: { label: '简体中文', lang: 'zh-CN' },
            },
            defaultLocale: 'root',
            sidebar: [
                { label: 'Guides', items: [{ autogenerate: { directory: 'guide' } }] },
                { label: 'Advanced', items: [{ autogenerate: { directory: 'advanced' } }] },
            ],
        }),
    ],
});
