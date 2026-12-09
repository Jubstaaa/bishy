import type { NextConfig } from 'next'

import createMDX from '@next/mdx'
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js'
import { createRequire } from 'node:module'

import { parseEnv } from './src/env'

const resolve = createRequire(import.meta.url).resolve

const withMDX = createMDX({
    options: {
        remarkPlugins: [
            resolve('remark-frontmatter'),
            [resolve('remark-mdx-frontmatter'), { name: 'frontmatter' }],
        ],
    },
})

export default function config(phase: string): NextConfig {
    const env =
        phase === PHASE_PRODUCTION_BUILD ? parseEnv(process.env) : undefined

    return withMDX({
        env: {
            CF_IMAGE_DELIVERY: String(
                env?.SITE_URL.startsWith('https://') === true
            ),
        },
        experimental: { globalNotFound: true, sri: { algorithm: 'sha256' } },
        images: {
            loader: 'custom',
            loaderFile: './src/lib/image-loader.ts',
        },
        output: 'export',
        poweredByHeader: false,
        reactStrictMode: true,
        trailingSlash: false,
        transpilePackages: [
            '@bishy/api',
            '@bishy/content',
            '@bishy/i18n',
            '@bishy/ui',
        ],
    })
}
