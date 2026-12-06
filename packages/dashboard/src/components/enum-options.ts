interface EnumOption<V extends number> {
    label: string
    value: V
}

export function enumOptions<const E extends Record<string, number>>(
    values: E,
    labels: Record<keyof E, string>
): EnumOption<E[keyof E]>[] {
    return Object.entries(values).map(([key, value]) => ({
        label: labels[key as keyof E],
        value: value as E[keyof E],
    }))
}
