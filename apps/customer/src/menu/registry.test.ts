import { Send01 } from '@untitledui/icons'
import { describe, expect, it } from 'vitest'

import type { MenuContext, MenuEntry } from '@/menu/types'

import { CURRENCY_TYPE } from '@/accounts'
import { menuEntries, selectEntries } from '@/menu/registry'

const entry = (id: string, overrides: Partial<MenuEntry> = {}): MenuEntry => ({
    areas: ['home'],
    icon: Send01,
    id,
    label: id,
    to: `/${id}`,
    ...overrides,
})

const context = (...types: number[]) =>
    ({
        currencyTypes: new Set(types),
        profile: {},
    }) as unknown as MenuContext

describe('menu registry', () => {
    it('keeps the entries of the six feature modules unique by id and path', () => {
        expect(new Set(menuEntries.map(({ id }) => id)).size).toBe(
            menuEntries.length
        )
        expect(new Set(menuEntries.map(({ to }) => to)).size).toBe(
            menuEntries.length
        )
    })

    it('selects the entries of one area in registration order', () => {
        const entries = [
            entry('a'),
            entry('b', { areas: ['menu'] }),
            entry('c', { areas: ['home', 'menu'] }),
        ]

        expect(
            selectEntries(entries, 'home', context()).map(({ id }) => id)
        ).toEqual(['a', 'c'])
    })

    it('drops an entry whose predicate rejects the context', () => {
        const entries = [
            entry('market', {
                when: ({ currencyTypes }) =>
                    currencyTypes.has(CURRENCY_TYPE.point),
            }),
        ]

        expect(selectEntries(entries, 'home', context())).toEqual([])
        expect(
            selectEntries(entries, 'home', context(CURRENCY_TYPE.point))
        ).toHaveLength(1)
    })
})
