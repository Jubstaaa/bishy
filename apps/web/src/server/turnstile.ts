const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'
const TIMEOUT_MS = 5000

export async function verifyTurnstile(
    secret: string,
    token: string,
    ip: string | undefined
): Promise<boolean> {
    const body = new URLSearchParams({ response: token, secret })
    if (ip) {
        body.set('remoteip', ip)
    }
    try {
        const response = await fetch(SITEVERIFY, {
            body,
            method: 'POST',
            signal: AbortSignal.timeout(TIMEOUT_MS),
        })
        const result = (await response.json()) as { success?: boolean }
        return result.success === true
    } catch {
        return false
    }
}
