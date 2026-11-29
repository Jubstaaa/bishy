import { vi } from 'vitest'

export const currency = {
    code: 'TRY',
    id: 'c',
    isSymbolOnRight: false,
    pattern: '#',
    symbol: '₺',
    title: 'Türk Lirası',
    type: 0 as const,
}

export const meta = { createDate: '2026-01-01T00:00:00Z', status: 1 as const }

export function jsonLdTypes(container: HTMLElement): string[] {
    return [
        ...container.querySelectorAll('script[type="application/ld+json"]'),
    ].map(
        script =>
            (JSON.parse(script.textContent) as { '@type': string })['@type']
    )
}

export function stubSiteEnv(): void {
    vi.stubEnv('API_URL', 'https://api.example.com')
    vi.stubEnv('DEPLOY_ENV', 'production')
    vi.stubEnv('NEXT_PUBLIC_TURNSTILE_SITE_KEY', 'site')
    vi.stubEnv('SITE_URL', 'https://bishy.com.tr')
}
