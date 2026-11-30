import { useEffect, useState } from 'react'

const SECOND_MS = 1000
const SECONDS_PER_MINUTE = 60
const MINUTES_PER_HOUR = 60

export function formatRemaining(remainingMs: number): string {
    const total = Math.max(0, Math.ceil(remainingMs / SECOND_MS))
    const seconds = total % SECONDS_PER_MINUTE
    const minutes = Math.floor(total / SECONDS_PER_MINUTE) % MINUTES_PER_HOUR
    const hours = Math.floor(total / (SECONDS_PER_MINUTE * MINUTES_PER_HOUR))
    return [hours, minutes, seconds]
        .map(part => String(part).padStart(2, '0'))
        .join(':')
}

export function useRemainingMs(target: null | string | undefined): number {
    const targetMs = target ? new Date(target).getTime() : 0
    const [now, setNow] = useState(() => Date.now())
    const running = targetMs > now
    useEffect(() => {
        if (!running) return undefined
        const timer = setInterval(() => {
            setNow(Date.now())
        }, SECOND_MS)
        return () => {
            clearInterval(timer)
        }
    }, [running])
    return Math.max(0, targetMs - now)
}
