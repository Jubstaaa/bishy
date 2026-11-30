import type { MDXComponents } from 'mdx/types'
import type { ComponentType } from 'react'

import type { FrontMatter } from './frontmatter'
import type { CampaignSlug, LegalSlug } from './slugs'

export type { FrontMatter } from './frontmatter'

export interface DocumentModule {
    default: ComponentType<{ components?: MDXComponents }>
    frontmatter: FrontMatter
}

type Loader = () => Promise<DocumentModule>

export const legalLoaders: Record<LegalSlug, Loader> = {
    'acik-riza-metni': () => import('./legal/acik-riza-metni.mdx'),
    'aydinlatma-metni': () => import('./legal/aydinlatma-metni.mdx'),
    'bireysel-cuzdan-sozlesmesi': () =>
        import('./legal/bireysel-cuzdan-sozlesmesi.mdx'),
    'cerez-politikasi': () => import('./legal/cerez-politikasi.mdx'),
    'complaint-and-satisfaction-policy': () =>
        import('./legal/complaint-and-satisfaction-policy.mdx'),
    'information-security': () => import('./legal/information-security.mdx'),
    'kullanim-sozlesmesi': () => import('./legal/kullanim-sozlesmesi.mdx'),
    'kvkk': () => import('./legal/kvkk.mdx'),
    'kvkk-aydinlatma': () => import('./legal/kvkk-aydinlatma.mdx'),
    'ticari-elektronik-ileti-izni': () =>
        import('./legal/ticari-elektronik-ileti-izni.mdx'),
}

export const campaignLoaders: Record<CampaignSlug, Loader> = {
    'bishy-market-kullanim-kosullari': () =>
        import('./docs/bishy-market-kullanim-kosullari.mdx'),
    'bishy-puanlar-ve-kazanma-sartlari': () =>
        import('./docs/bishy-puanlar-ve-kazanma-sartlari.mdx'),
    'cark-genel-kosullar': () => import('./docs/cark-genel-kosullar.mdx'),
    'gizlilik-ve-cerez-politikasi': () =>
        import('./docs/gizlilik-ve-cerez-politikasi.mdx'),
    'mesafeli-satis-sozlesmesi': () =>
        import('./docs/mesafeli-satis-sozlesmesi.mdx'),
    'uyelik-sozlesmesi': () => import('./docs/uyelik-sozlesmesi.mdx'),
}

export const blogLoaders: Record<string, Loader> = {}
export const pressLoaders: Record<string, Loader> = {}
export const projectLoaders: Record<string, Loader> = {}
