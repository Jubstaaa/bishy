'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'

const MIN_CORES = 4
const WIDE_SCREEN = '(min-width: 1024px)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const FALLBACK_DELAY_MS = 5000
const EAGER_DELAY_MS = 300
const WAKE_EVENTS = ['pointermove', 'scroll', 'keydown'] as const

interface GateOptions {
    eager?: boolean
    wideOnly?: boolean
}

interface SaveDataNavigator extends Navigator {
    connection?: { saveData?: boolean }
}

export function useSceneGate({
    eager = false,
    wideOnly = true,
}: GateOptions = {}): boolean {
    const supported = useSceneSupport(wideOnly)
    const [ready, setReady] = useState(false)
    useEffect(() => {
        if (supported !== true) return undefined
        const show = () => {
            setReady(true)
        }
        const timer = setTimeout(
            show,
            eager ? EAGER_DELAY_MS : FALLBACK_DELAY_MS
        )
        for (const event of WAKE_EVENTS) {
            window.addEventListener(event, show, { once: true, passive: true })
        }
        return () => {
            clearTimeout(timer)
            for (const event of WAKE_EVENTS) {
                window.removeEventListener(event, show)
            }
        }
    }, [eager, supported])
    return ready
}

export function useSceneSupport(wideOnly = true): boolean | undefined {
    return useSyncExternalStore(
        subscribeToNothing,
        () => canRender(wideOnly),
        () => undefined
    )
}

function canRender(wideOnly: boolean): boolean {
    const { connection, hardwareConcurrency } = navigator as SaveDataNavigator
    return (
        (!wideOnly || window.matchMedia(WIDE_SCREEN).matches) &&
        !window.matchMedia(REDUCED_MOTION).matches &&
        connection?.saveData !== true &&
        hardwareConcurrency >= MIN_CORES &&
        hasGpu()
    )
}

function subscribeToNothing(): () => void {
    return () => undefined
}

const SOFTWARE_RENDERER = /swiftshader|llvmpipe|softpipe|basic render/i

let gpu: boolean | undefined

function hasGpu(): boolean {
    gpu ??= probeGpu()
    return gpu
}

function probeGpu(): boolean {
    try {
        const gl = document.createElement('canvas').getContext('webgl2', {
            failIfMajorPerformanceCaveat: true,
        })
        if (gl === null) return false
        const info = gl.getExtension('WEBGL_debug_renderer_info')
        const renderer: unknown = gl.getParameter(
            info?.UNMASKED_RENDERER_WEBGL ?? gl.RENDERER
        )
        return !(
            typeof renderer === 'string' && SOFTWARE_RENDERER.test(renderer)
        )
    } catch {
        return false
    }
}
