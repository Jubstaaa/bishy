import { useCallback, useEffect, useState } from 'react'

const TICK_MS = 1000

export function useCountdown(seconds: number): {
    remaining: number
    restart: () => void
} {
    const [remaining, setRemaining] = useState(seconds)
    useEffect(() => {
        if (remaining <= 0) return undefined
        const timer = setTimeout(() => {
            setRemaining(remaining - 1)
        }, TICK_MS)
        return () => {
            clearTimeout(timer)
        }
    }, [remaining])
    const restart = useCallback(() => {
        setRemaining(seconds)
    }, [seconds])
    return { remaining, restart }
}
