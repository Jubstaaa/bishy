import type { IConfiguration } from 'dependency-cruiser'

const config: IConfiguration = {
    extends: '@jubstaa/config/dependency-cruiser',
    forbidden: [
        {
            from: {
                orphan: true,
                pathNot: [
                    '[.]d[.]ts$',
                    '(^|/)tsconfig[.]json$',
                    '(^|/)[.][^/]+[.](?:js|cjs|mjs|ts|cts|mts|json)$',
                    '[.]config[.](?:js|cjs|mjs|ts|cts|mts)$',
                    '[.](?:test|spec)[.]tsx?$',
                    '^apps/[^/]+/src/app/.*(?:page|layout|not-found|route|sitemap|robots|manifest)[.]tsx?$',
                    '^apps/[^/]+/src/mdx-components[.]tsx$',
                    '^apps/[^/]+/scripts/',
                    '^packages/[^/]+/scripts/',
                    '^packages/app-config/src/(?:eslint|vitest|vitest-setup)[.]ts$',
                    '^packages/ui/src/components/[^/]+[.]tsx$',
                ],
            },
            name: 'no-orphans',
            severity: 'error',
            to: {},
        },
        {
            from: { path: '^apps/([^/]+)/' },
            name: 'app-not-to-other-app',
            severity: 'error',
            to: { path: '^apps/', pathNot: '^apps/$1/' },
        },
        {
            from: { path: '^packages/' },
            name: 'package-not-to-app',
            severity: 'error',
            to: { path: '^apps/' },
        },
        {
            from: { path: '^packages/(api|i18n)/' },
            name: 'leaf-package-not-to-other-package',
            severity: 'error',
            to: { path: '^packages/', pathNot: '^packages/$1/' },
        },
    ],
    options: {
        exclude: {
            path: [
                'node_modules',
                '[.]next',
                '[.]turbo',
                '/out/',
                '/generated(-shell)?/',
                '[.]wasm[?]url$',
            ],
        },
        tsConfig: {
            fileName: process.env.DEPCRUISE_TS_CONFIG ?? 'tsconfig.json',
        },
    },
}

export default config
