import type { ComponentType } from 'react'

import type { LegalSlug } from './slugs'

type LegalLoader = () => Promise<{ default: ComponentType }>

export const legalLoaders: Record<LegalSlug, LegalLoader> = {
    'aydinlatma-metni': () => import('./legal/aydinlatma-metni.mdx'),
    'cerez-politikasi': () => import('./legal/cerez-politikasi.mdx'),
    'kullanim-sozlesmesi': () => import('./legal/kullanim-sozlesmesi.mdx'),
    'kvkk': () => import('./legal/kvkk.mdx'),
}
