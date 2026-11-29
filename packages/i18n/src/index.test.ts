import { describe, expect, it } from 'vitest'

import { defaultLocale, getMessages, getTranslator, locales } from './index'

describe('i18n', () => {
    it('is Turkish only', () => {
        expect(locales).toEqual(['tr'])
        expect(defaultLocale).toBe('tr')
    })

    it('translates a typed key', () => {
        expect(getTranslator()('home.cta')).toBe('Hemen başlayın')
    })

    it('exposes the catalog for providers', () => {
        expect(getMessages().common.appName).toBe('Bishy')
    })

    it('rejects an unknown key at compile time', () => {
        const t = getTranslator()
        // @ts-expect-error -- the key is not in the catalog
        t('home.missing')
        expect(true).toBe(true)
    })
})
