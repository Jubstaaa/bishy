import { type ComponentType, lazy } from 'react'

export function lazyPage<TName extends string, TProps extends object>(
    load: () => Promise<Record<TName, ComponentType<TProps>>>,
    name: TName
): ComponentType<TProps> {
    return lazy<ComponentType<TProps>>(async () => ({
        default: (await load())[name],
    }))
}
