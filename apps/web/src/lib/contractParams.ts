export const MAX_PARAM_LENGTH = 200

export type ContractQuery = Readonly<
    Record<string, readonly string[] | string | undefined>
>

export function cleanParam(
    value: readonly string[] | string | undefined
): string {
    const first = typeof value === 'string' ? value : value?.[0]
    return (first ?? '').trim().slice(0, MAX_PARAM_LENGTH)
}

export function hasQuery(query: ContractQuery): boolean {
    return Object.keys(query).length > 0
}
