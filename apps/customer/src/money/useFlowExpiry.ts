import { useEffect, useEffectEvent } from 'react'

const MAX_TIMER_DELAY = 2_147_483_647

export function useFlowExpiry(
    flow: undefined | { expireDate?: string; token: string },
    onExpire: (token: string) => void
) {
    const expire = useEffectEvent(onExpire)
    const expireDate = flow?.expireDate
    const token = flow?.token
    useEffect(() => {
        if (!expireDate || !token) return undefined
        const delay = Date.parse(expireDate) - Date.now()
        if (delay > MAX_TIMER_DELAY) return undefined
        const timer = setTimeout(
            () => {
                expire(token)
            },
            Math.max(delay, 0)
        )
        return () => {
            clearTimeout(timer)
        }
    }, [expireDate, token])
}
