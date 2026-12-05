'use client'

import { useEffect, useState } from 'react'

const MIN_CORES = 4
const WIDE_SCREEN = '(min-width: 1024px)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const FALLBACK_DELAY_MS = 5000
const WAKE_EVENTS = ['pointermove', 'scroll', 'keydown'] as const

interface SaveDataNavigator extends Navigator {
    connection?: { saveData?: boolean }
}

export function useSceneGate(): boolean {
    const [ready, setReady] = useState(false)
    useEffect(() => {
        if (!canRender()) return undefined
        const show = () => {
            setReady(true)
        }
        const timer = setTimeout(show, FALLBACK_DELAY_MS)
        for (const event of WAKE_EVENTS) {
            window.addEventListener(event, show, { once: true, passive: true })
        }
        return () => {
            clearTimeout(timer)
            for (const event of WAKE_EVENTS) {
                window.removeEventListener(event, show)
            }
        }
    }, [])
    return ready
}

function canRender(): boolean {
    const { connection, hardwareConcurrency } = navigator as SaveDataNavigator
    return (
        window.matchMedia(WIDE_SCREEN).matches &&
        !window.matchMedia(REDUCED_MOTION).matches &&
        connection?.saveData !== true &&
        hardwareConcurrency >= MIN_CORES &&
        hasWebGl2()
    )
}

function hasWebGl2(): boolean {
    try {
        return document.createElement('canvas').getContext('webgl2') !== null
    } catch {
        return false
    }
}
