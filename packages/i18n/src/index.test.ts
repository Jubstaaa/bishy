import { describe, expect, it } from 'vitest'

import { getMessages, getTranslator } from './catalog'
import { defaultLocale, loadTranslator, locales } from './index'
import { customerAccount } from './messages/tr/customer-account'
import { customerFriends } from './messages/tr/customer-friends'
import { customerInstruments } from './messages/tr/customer-instruments'
import { customerMoney } from './messages/tr/customer-money'
import { customerRewards } from './messages/tr/customer-rewards'
import { customerShared } from './messages/tr/customer-shared'
import { customerSupport } from './messages/tr/customer-support'

describe('i18n', () => {
    it('defaults to Turkish and offers English', () => {
        expect(locales).toEqual(['tr', 'en'])
        expect(defaultLocale).toBe('tr')
    })

    it('translates panel copy to English', () => {
        expect(getTranslator('en')('common.next')).toBe('Next')
    })

    it('falls back to Turkish for keys English does not cover', () => {
        expect(getTranslator('en')('press.title')).toBe('Basında Biz')
    })

    it('translates the public site into English', () => {
        expect(getTranslator('en')('home.faq.title')).toBe(
            'Frequently asked questions'
        )
    })

    it('translates a typed key', () => {
        expect(getTranslator()('home.faq.title')).toBe('Sıkça sorulan sorular')
    })

    it('loads one language at a time, English with the Turkish fallback', async () => {
        expect((await loadTranslator('tr', 'shared'))('common.next')).toBe(
            'Sonraki'
        )
        const english = await loadTranslator('en', 'merchant')
        expect(english('common.next')).toBe('Next')
        expect(english('merchant.dashboard.kpis.unread')).not.toBe(
            (await loadTranslator('tr', 'merchant'))(
                'merchant.dashboard.kpis.unread'
            )
        )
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

    it('keeps the customer feature files free of overlapping groups', () => {
        const files = [
            customerAccount,
            customerFriends,
            customerInstruments,
            customerMoney,
            customerRewards,
            customerShared,
            customerSupport,
        ]
        const total = files.flatMap(file => Object.keys(file)).length
        expect(Object.keys(getMessages().customer)).toHaveLength(total)
    })
})
