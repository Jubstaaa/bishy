import type { ComponentType, SVGProps } from 'react'

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

const WRAPPED_COMPONENT_TYPES = new Set([
    Symbol.for('react.forward_ref'),
    Symbol.for('react.memo'),
])

export const isReactComponent = (value: unknown): value is IconComponent => {
    if (typeof value === 'function') return true
    if (typeof value !== 'object' || value === null) return false

    return (
        '$$typeof' in value &&
        typeof value.$$typeof === 'symbol' &&
        WRAPPED_COMPONENT_TYPES.has(value.$$typeof)
    )
}
