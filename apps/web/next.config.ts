import type { NextConfig } from 'next'

import createMDX from '@next/mdx'
import { PHASE_PRODUCTION_BUILD } from 'next/constants.js'
import { createRequire } from 'node:module'

import { CONTRACT_PATH } from './src/config/contract'
import {
    contractHeaders,
    mediaCacheHeaders,
    securityHeaders,
} from './src/config/headers'
import { redirects } from './src/config/redirects'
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
    const building = phase === PHASE_PRODUCTION_BUILD
    const env = building ? parseEnv(process.env) : undefined
    const siteUrl = env?.DEPLOY_ENV === 'production' ? env.SITE_URL : undefined
    const apiUrl = env?.API_URL ?? process.env.API_URL
    const apiOrigin =
        apiUrl !== undefined && URL.canParse(apiUrl)
            ? new URL(apiUrl).origin
            : undefined

    return withMDX({
        env: {
            CF_IMAGE_DELIVERY: String(
                env?.SITE_URL.startsWith('https://') === true
            ),
        },
        experimental: { sri: { algorithm: 'sha256' } },
        headers() {
            return Promise.resolve([
                {
                    headers: mediaCacheHeaders(),
                    source: '/media/:path*',
                },
                {
                    headers: securityHeaders({
                        apiOrigin,
                        deployEnv: siteUrl === undefined ? 'dev' : 'production',
                        development: !building,
                    }),
                    source: '/:path*',
                },
                {
                    headers: contractHeaders(),
                    source: CONTRACT_PATH,
                },
            ])
        },
        images: {
            loader: 'custom',
            loaderFile: './src/lib/imageLoader.ts',
        },
        poweredByHeader: false,
        reactStrictMode: true,
        redirects() {
            const www =
                siteUrl === undefined
                    ? []
                    : [
                          {
                              destination: `${siteUrl}/:path*`,
                              has: [
                                  {
                                      type: 'host' as const,
                                      value: `www.${new URL(siteUrl).hostname}`,
                                  },
                              ],
                              permanent: true,
                              source: '/:path*',
                          },
                      ]
            return Promise.resolve([...www, ...redirects])
        },
        trailingSlash: false,
        transpilePackages: [
            '@bishy/api',
            '@bishy/content',
            '@bishy/i18n',
            '@bishy/ui',
        ],
    })
}
