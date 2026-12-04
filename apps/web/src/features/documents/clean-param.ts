export const MAX_PARAM_LENGTH = 200

export function cleanParam(value: null | string | undefined): string {
    return (value ?? '').trim().slice(0, MAX_PARAM_LENGTH)
}
