import { describe, expect, it } from 'vitest'

import { defaultLocale, getMessages, getTranslator, locales } from './index'
import { customerAccount } from './messages/tr/customerAccount'
import { customerFriends } from './messages/tr/customerFriends'
import { customerInstruments } from './messages/tr/customerInstruments'
import { customerMoney } from './messages/tr/customerMoney'
import { customerRewards } from './messages/tr/customerRewards'
import { customerShared } from './messages/tr/customerShared'
import { customerSupport } from './messages/tr/customerSupport'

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
