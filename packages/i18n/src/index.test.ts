import { describe, expect, it } from 'vitest'

import { defaultLocale, getMessages, getTranslator, locales } from './index'
import { customerAccount } from './messages/tr/customer-account'
import { customerFriends } from './messages/tr/customer-friends'
import { customerInstruments } from './messages/tr/customer-instruments'
import { customerMoney } from './messages/tr/customer-money'
import { customerRewards } from './messages/tr/customer-rewards'
import { customerShared } from './messages/tr/customer-shared'
import { customerSupport } from './messages/tr/customer-support'

describe('i18n', () => {
    it('is Turkish only', () => {
        expect(locales).toEqual(['tr'])
        expect(defaultLocale).toBe('tr')
    })

    it('translates a typed key', () => {
        expect(getTranslator()('home.cta')).toBe('Cüzdan İndir')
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
