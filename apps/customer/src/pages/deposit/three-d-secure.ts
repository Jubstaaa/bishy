import { UserFacingError } from '@bishy/dashboard/kit'

export function openThreeDSecure(result: unknown) {
    const url = secureUrlOf(result)
    if (!url) throw new UserFacingError('3-D Secure adresi alınamadı.')
    window.location.assign(url)
}

function secureUrlOf(result: unknown): string | undefined {
    if (typeof result !== 'string') return undefined
    try {
        const url = new URL(result)
        return url.protocol === 'https:' ? url.href : undefined
    } catch {
        return undefined
    }
}
