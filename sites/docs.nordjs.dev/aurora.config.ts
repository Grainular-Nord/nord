import { defineConfig } from '@grainular/aurora';
import analytics from './analytics.txt?raw';
import './custom.css';
import { EcosystemPopover } from './src/components/ecosystem-popover';

const packages = [
    {
        name: 'Router',
        href: '/ecosystem/router',
        description: 'Match URLs and render pages with the browser’s Navigation API.',
        pages: [
            { slug: 'routes', label: 'Route parameters and queries' },
            { slug: 'navigation', label: 'Links and navigation' },
            { slug: 'hooks', label: 'Hooks and redirects' },
            { slug: 'loading', label: 'Lazy routes and data' },
            { slug: 'transitions', label: 'View transitions' },
        ],
    },
    {
        name: 'Forms',
        href: '/ecosystem/forms',
        description: 'Bind inputs, validate fields, and display errors on submission.',
        pages: [
            { slug: 'controls', label: 'Controls and bindings' },
            { slug: 'validation', label: 'Validation and errors' },
            { slug: 'validators', label: 'Custom validators' },
            { slug: 'collections', label: 'Lists and multiple selections' },
            { slug: 'submission', label: 'Submitting and resetting' },
        ],
    },
    {
        name: 'Resource',
        href: '/ecosystem/resource',
        description: 'Fetch data again when its dependencies change and cancel stale requests.',
        pages: [
            { slug: 'dependencies', label: 'Dependencies and cancellation' },
            { slug: 'lifecycle', label: 'Updates and cleanup' },
        ],
    },
    {
        name: 'Silo',
        href: '/ecosystem/silo',
        description: 'Share state through actions and subscribe to selected values.',
        pages: [
            { slug: 'selectors', label: 'Selectors and subscriptions' },
            { slug: 'actions', label: 'Actions and nested state' },
        ],
    },
    {
        name: 'Styled',
        href: '/ecosystem/styled',
        description: 'Scope CSS to a component and reuse its stylesheet across instances.',
        pages: [
            { slug: 'scope', label: 'Selector scope' },
            { slug: 'reuse', label: 'Sharing styles' },
        ],
    },
    {
        name: 'Custom Elements',
        href: '/ecosystem/custom-elements',
        description: 'Expose a Nørd component as an HTML element with attributes and events.',
        pages: [
            { slug: 'events', label: 'Attributes and events' },
            { slug: 'lifecycle', label: 'Shadow DOM and lifecycle' },
        ],
    },
    {
        name: 'Aurora',
        href: '/ecosystem/aurora',
        description: 'Build a static site from Markdown and add interactive Nørd components.',
        pages: [
            { slug: 'navigation', label: 'Pages and navigation' },
            { slug: 'islands', label: 'Interactive islands' },
        ],
    },
];

export default defineConfig({
    content: 'docs/**/*.md',
    navigation: [
        {
            root: '/',
            label: 'Introduction',
            children: [
                { path: '/', label: 'Overview' },
                { path: '/getting-started', label: 'Getting started' },
                { path: '/ecosystem', label: 'Ecosystem' },
            ],
        },
        {
            root: '/',
            label: 'Core concepts',
            children: [
                { path: '/templates-and-components', label: 'Templates and components' },
                { path: '/reactivity', label: 'Reactivity and grains' },
                { path: '/lifecycle-and-cleanup', label: 'Lifecycle and cleanup' },
                { path: '/typescript', label: 'TypeScript' },
            ],
        },
        {
            root: '/',
            label: 'Directives',
            children: [
                { path: '/directives', label: 'Overview' },
                { path: '/directives/events-and-attributes', label: 'Events and attributes' },
                { path: '/directives/refs-and-lifecycle', label: 'Refs and lifecycle' },
                { path: '/directives/portals', label: 'Portals' },
                { path: '/directives/custom', label: 'Creating directives' },
            ],
        },
        {
            root: '/',
            label: 'Control flow',
            children: [
                { path: '/structs', label: 'Overview' },
                { path: '/structs/conditional-rendering', label: 'Conditional rendering' },
                { path: '/structs/lists', label: 'Lists' },
                { path: '/structs/async-rendering', label: 'Async rendering' },
                { path: '/structs/built-ins', label: 'Other built-ins' },
                { path: '/structs/custom', label: 'Creating structs' },
            ],
        },
        {
            root: '/',
            label: 'Resources',
            children: [
                { path: '/server-rendering', label: 'Server rendering' },
                { path: '/tooling', label: 'Tooling' },
                { path: '/api-reference', label: 'API reference' },
                { path: '/llms', label: 'LLM documentation' },
                { path: '/llms/mcp', label: 'MCP server' },
            ],
        },
        {
            root: '/ecosystem',
            label: 'Ecosystem',
            children: [
                { path: '/ecosystem', label: 'Overview' },
                ...packages.map(({ name, href }) => ({ path: href, label: name })),
            ],
        },
        {
            root: '/ecosystem',
            label: 'Nørd',
            children: [
                { path: '/', label: 'Guide' },
                { path: '/api-reference', label: 'API reference' },
            ],
        },
        ...packages.map(({ name, href, pages }) => ({
            root: href,
            label: name,
            children: [
                { path: href, label: 'Getting started' },
                ...pages.map(({ slug, label }) => ({ path: href + '/' + slug, label })),
                { path: '/ecosystem', label: 'All packages' },
            ],
        })),
    ],
    search: true,
    page: {
        language: 'en',
        themeColor: '#0b0c0f',
        head: '<link rel="icon" type="image/svg+xml" href="/nord-logo.svg" /><link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" /><link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" /><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" /><link rel="manifest" href="/site.webmanifest" /><meta name="generator" content="Aurora" />',
    },
    site: {
        url: 'https://docs.nordjs.dev',
        title: 'Nørd',
        description: 'Build apps, not bundles.',
        image: '/og-image.png',
        logo: '/nord-logo.svg',
        navigation: [
            EcosystemPopover({
                items: [
                    ...packages,
                    {
                        name: 'MCP server',
                        href: '/llms/mcp',
                        description: 'Give AI agents the documentation and your installed API signatures.',
                    },
                ],
            }),
            { text: 'Playground', link: 'https://playground.nordjs.dev' },
            { text: 'Guide', link: '/getting-started' },
            { text: 'API', link: '/api-reference' },
            { text: 'LLMs', link: '/llms' },
        ],
        social: [
            {
                label: 'GitHub repository',
                link: 'https://github.com/grainular-nord/nord',
                icon: 'github',
            },
        ],
        footer: {
            text: 'Released under the MIT License. Copyright © 2023–2026 Sebastian Heinz.',
            navigation: [{ text: 'LLM Documentation', link: '/llms' }],
        },
    },

    // Small analytics plugin
    vite: {
        plugins: [
            {
                name: 'analytics',
                apply: 'build',
                enforce: 'post',
                generateBundle(_options, bundle) {
                    if (process.env.VITE_ANALYTICS !== 'true') return;

                    const key = process.env.VITE_ANALYTICS_DOCS_KEY;
                    const endpoint = process.env.VITE_ANALYTICS_ENDPOINT;
                    if (!key || !endpoint) return;

                    const script = `<script data-site="${key}" data-endpoint="${endpoint}">${analytics}</script>`;

                    for (const asset of Object.values(bundle)) {
                        if (asset.type !== 'asset' || !asset.fileName.endsWith('.html')) continue;
                        if (typeof asset.source !== 'string') continue;

                        asset.source = asset.source.replace('</head>', `${script}\n</head>`);
                    }
                },
            },
        ],
    },
});
