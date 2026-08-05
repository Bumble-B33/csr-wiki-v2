import {defaultTheme} from '@vuepress/theme-default'
import {defineUserConfig} from 'vuepress/cli'
import {viteBundler} from '@vuepress/bundler-vite'

export default defineUserConfig({
    lang: 'en-US',
    title: 'Wiki',
    description: 'Welcome to the Clay Soldiers Remake Wiki',
    base: '/csr-wiki-v2/',

    theme: defaultTheme({
        logo: '/images/logo/clay_soldiers_logo.png',
        navbar: [
            {
                text: '26.1.2',
                children: [
                    {
                        text: '1.21.1',
                        link: 'https://bumble-b33.github.io/csr-wiki/'
                    }
                ],
            },
            '/',
            {
                text: 'Content',
                children: [
                    '/getting-started',
                    '/wiki/',
                ]
            }
        ],
        sidebar: {
            '/getting-started': 'heading',
            '/wiki/': 'heading',
            '/wiki/clay-soldiers': [
                {
                    text: 'Clay Soldiers Remake',
                    children: [
                        '/wiki/clay-soldiers',
                        '/wiki/mounts',
                        '/wiki/work'
                    ],
                }
            ],
            '/wiki/mounts': [
                {
                    text: 'Clay Soldiers Remake',
                    children: [
                        '/wiki/clay-soldiers',
                        '/wiki/mounts',
                        '/wiki/work'
                    ],
                }
            ],
            '/wiki/work': [
                {
                    text: 'Clay Soldiers Remake',
                    children: [
                        '/wiki/clay-soldiers',
                        '/wiki/mounts',
                        '/wiki/work'
                    ],
                }
            ],
            '/wiki/items/': [
                {
                    text: 'Items',
                    children: [
                        'soldier-puppet.md',
                        'clay-horses.md',
                        'clay-brush.md',
                        'clay-cookie.md',
                        'clay-goggles.md',
                        'slime-boots.md',
                        'clay-pouch.md',
                        'clay-staff.md',
                        'clay-disruptor',
                        'statometer.md',
                        'hamster-wheel.md',
                        'batteries.md',
                        'chips-and-addons.md',
                        'charging_pad.md',
                        'blueprints.md'
                    ],
                }

            ],
        },
    }),
    head: [
        ['link', {rel: 'icon', type: "image/png", href: "/csr-wiki/images/logo/favicon-96x96.png", sizes: "96x96" }],
        ['link', {rel: 'icon', type: "image/svg+xml", href: "/csr-wiki/images/logo/favicon.svg" }],
        ['link', {rel: 'shortcut icon', href: "/csr-wiki/images/logo/favicon.ico" }],
        ['link', {rel: 'apple-touch-icon', href: "/csr-wiki/images/logo/apple-touch-icon.png", sizes: "180x180" }],
        ['meta', {name: "apple-mobile-web-app-title", content: "CSR Wiki" }],
        ['link', {rel: 'manifest', href: "/csr-wiki/images/logo/site.webmanifest" }],
    ],

    bundler: viteBundler(),
})


