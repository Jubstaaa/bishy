import { useEffect } from 'react'
import { useLocation } from 'react-router'

import { hasSeenTour } from '@/tour/seen'
import { startTour } from '@/tour/start-tour'

export function HomeTour() {
    const { key, state } = useLocation() as {
        key: string
        state: null | { tour?: boolean }
    }
    const replay = state?.tour === true
    useEffect(() => {
        if (!replay && hasSeenTour()) return undefined
        return startTour()
    }, [key, replay])
    return null
}
