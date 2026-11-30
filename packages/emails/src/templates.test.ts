import { Liquid } from 'liquidjs'
import { expect, it, describe as suite } from 'vitest'

import { compile, type Contract, describe, placeholder } from './liquid'
import { loadTemplates } from './templates'

const engine = new Liquid()
const templates = await loadTemplates()

function combinations(contract: Contract): Record<string, string>[] {
    return contract.selectors.reduce<Record<string, string>[]>(
        (rows, { key, values }) =>
            rows.flatMap(row =>
                values.map(value => ({ ...row, [key]: value }))
            ),
        [{}]
    )
}

function sampleData(
    contract: Contract,
    selection: Record<string, string>,
    withOptional: boolean
) {
    const keys = [
        ...contract.placeholders,
        ...(withOptional ? contract.optionalPlaceholders : []),
    ]
    return {
        message: {
            custom_data: {
                ...selection,
                ...Object.fromEntries(keys.map(key => [key, `value-${key}`])),
            },
        },
    }
}

suite('templates', () => {
    it('finds every migrated template', () => {
        expect(templates.length).toBeGreaterThanOrEqual(36)
    })

    it.each(templates)(
        '$name declares and uses its placeholders',
        async ({ module }) => {
            const contract = describe(module.schema)
            const html = await compile(module)
            const declared = [
                ...contract.placeholders,
                ...contract.optionalPlaceholders,
                ...contract.selectors.map(({ key }) => key),
            ]

            for (const key of [
                ...contract.placeholders,
                ...contract.optionalPlaceholders,
            ]) {
                expect(html, key).toContain(placeholder(key))
            }
            const used = [
                ...html.matchAll(/\{\{ message\.custom_data\.(\w+) \}\}/g),
            ].map(match => match[1])
            expect(declared).toEqual(expect.arrayContaining(used))
            expect(html).not.toMatch(/undefined|\[object/)
        }
    )

    it.each(templates)(
        '$name is valid Liquid that resolves for every variant',
        async ({ module }) => {
            const contract = describe(module.schema)
            const html = await compile(module)
            const parsed = engine.parse(html)

            for (const selection of combinations(contract)) {
                for (const withOptional of contract.optionalPlaceholders
                    .length > 0
                    ? [true, false]
                    : [true]) {
                    const rendered = await engine.render(
                        parsed,
                        sampleData(contract, selection, withOptional)
                    )
                    expect(rendered).not.toMatch(/\{\{|\{%/)
                    for (const key of contract.placeholders) {
                        expect(rendered, key).toContain(`value-${key}`)
                    }
                }
            }
        }
    )
})

suite('deposit contract', () => {
    it('separates values from selectors', () => {
        const deposit = templates.find(({ name }) => name === 'deposit')
        expect(deposit && describe(deposit.module.schema)).toEqual({
            optionalPlaceholders: [],
            placeholders: ['account_code', 'transaction_amount'],
            selectors: [
                { key: 'lang', values: ['en', 'tr'] },
                { key: 'method', values: ['atm', 'wire', 'card'] },
            ],
        })
    })
})
