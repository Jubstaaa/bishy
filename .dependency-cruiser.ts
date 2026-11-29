import type { IConfiguration } from 'dependency-cruiser'

const config: IConfiguration = {
    extends: '@jubstaa/config/dependency-cruiser',
    forbidden: [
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
                '/generated/',
            ],
        },
    },
}

export default config
