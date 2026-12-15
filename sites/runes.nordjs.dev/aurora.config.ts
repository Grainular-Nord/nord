import { navigation } from './src/pages';
import { defineConfig } from '@grainular/aurora';
import '@grainular/runes/themes/aurora.css';
import '@grainular/runes/themes/runes.css';
import './style.css';
import './src/playground/playground.css';

export default defineConfig({
    content: 'docs/**/*.md',
    navigation: [
        {
            label: 'Overview',
            children: [
                { path: '/getting-started', label: 'Getting started' },
                { path: '/themes', label: 'Themes' },
            ],
        },
        ...navigation(),
    ],
    slots: {
        headerActions: { client: true, component: () => import('./src/theme-picker') },
    },
    components: [
        { name: 'StyleGallery', client: true, component: () => import('./src/gallery') },
        { name: 'Hero', client: false, component: () => import('./src/hero') },
        { name: 'Preview', client: true, component: () => import('./src/preview') },
        { name: 'Playground', client: true, component: () => import('./src/playground') },
    ],
    layouts: [
        { name: 'component', layout: () => import('./src/layouts/component') },
        { name: 'landing', layout: () => import('./src/layouts/landing') },
    ],
    search: true,
    page: { language: 'en', themeColor: '#171717', head: '<link rel="icon" href="/rune.svg" type="image/svg+xml" />' },
    site: {
        title: 'Runes',
        url: 'https://runes.nordjs.dev',
        logo: '/rune.svg',
        description: 'Components, directives and behavior factories for Nørd.',
        navigation: [
            { text: 'Guide', link: '/getting-started' },
            { text: 'Components', link: '/button' },
            { text: 'Themes', link: '/themes' },
        ],
        social: [{ label: 'Nørd on GitHub', link: 'https://github.com/grainular-nord/nord', icon: 'github' }],
        footer: {
            text: 'Built with Runes, Aurora and Nørd.',
            navigation: [
                { text: 'Nørd', link: 'https://nordjs.dev' },
                { text: 'Aurora', link: 'https://aurora.nordjs.dev' },
            ],
        },
    },
});
