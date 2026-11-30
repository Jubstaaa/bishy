import { render } from '@react-email/components'
import { type ComponentType, createElement } from 'react'
import { z } from 'zod'

export interface Contract {
    optionalPlaceholders: string[]
    placeholders: string[]
    selectors: Selector[]
}

export interface EmailModule {
    default: ComponentType<never>
    schema: z.ZodObject
}

export interface Selector {
    key: string
    values: string[]
}

interface Arm {
    condition: null | string
    value: string | undefined
}

const reference = (key: string) => `message.custom_data.${key}`

export const placeholder = (key: string): string => `{{ ${reference(key)} }}`

export async function compile({
    default: Component,
    schema,
}: EmailModule): Promise<string> {
    const contract = describe(schema)
    const dimensions = [
        ...contract.selectors.map(item => item.key),
        ...contract.optionalPlaceholders,
    ]
    const base = Object.fromEntries(
        contract.placeholders.map(key => [key, placeholder(key)])
    )

    const walk = async (
        remaining: string[],
        props: Record<string, unknown>
    ): Promise<string> => {
        const [key, ...rest] = remaining
        if (key === undefined)
            return render(createElement(Component, props as never))
        const rendered = await Promise.all(
            arms(key, contract).map(async ({ condition, value }) => ({
                condition,
                html: await walk(rest, { ...props, [key]: value }),
            }))
        )
        return rendered.length === 1
            ? (rendered[0]?.html ?? '')
            : joinArms(rendered)
    }

    return walk(dimensions, base)
}

export function describe(schema: z.ZodObject): Contract {
    const contract: Contract = {
        optionalPlaceholders: [],
        placeholders: [],
        selectors: [],
    }
    for (const [key, field] of Object.entries(schema.shape)) {
        if (field instanceof z.ZodEnum) {
            contract.selectors.push({ key, values: field.options.map(String) })
        } else if (field instanceof z.ZodOptional) {
            contract.optionalPlaceholders.push(key)
        } else {
            contract.placeholders.push(key)
        }
    }
    return contract
}

function arms(key: string, contract: Contract): Arm[] {
    const selector = contract.selectors.find(item => item.key === key)
    if (!selector) {
        return [
            { condition: reference(key), value: placeholder(key) },
            { condition: null, value: undefined },
        ]
    }
    return selector.values.map((value, index) => ({
        condition:
            index === selector.values.length - 1
                ? null
                : `${reference(key)} == '${value}'`,
        value,
    }))
}

function joinArms(
    rendered: { condition: null | string; html: string }[]
): string {
    const [first, ...others] = rendered
    if (!first) return ''
    const tail = others.map(({ condition, html }) =>
        condition ? `{% elsif ${condition} %}${html}` : `{% else %}${html}`
    )
    return `{% if ${first.condition} %}${first.html}${tail.join('')}{% endif %}`
}
