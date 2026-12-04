'use client'

import type { COBEOptions } from 'cobe'
import type { ReactElement } from 'react'

import dynamic from 'next/dynamic'
import { useEffect, useState } from 'react'

const Globe = dynamic(
    () => import('@/components/magicui/globe').then(module => module.Globe),
    { ssr: false }
)

const MIN_CORES = 4
const WIDE_SCREEN = '(min-width: 1024px)'
const REDUCED_MOTION = '(prefers-reduced-motion: reduce)'
const IDLE_TIMEOUT_MS = 2500

const BRAND: [number, number, number] = [0, 0.55, 1]

const CONFIG: COBEOptions = {
    baseColor: [0.12, 0.2, 0.36],
    dark: 1,
    devicePixelRatio: 2,
    diffuse: 1.2,
    glowColor: [0.05, 0.25, 0.6],
    height: 800,
    mapBrightness: 5,
    mapSamples: 16_000,
    markerColor: BRAND,
    markers: [
        { location: [41.0082, 28.9784], size: 0.12 },
        { location: [39.9334, 32.8597], size: 0.06 },
        { location: [38.4237, 27.1428], size: 0.05 },
        { location: [51.5072, -0.1276], size: 0.05 },
        { location: [48.8566, 2.3522], size: 0.04 },
        { location: [52.52, 13.405], size: 0.04 },
        { location: [25.2048, 55.2708], size: 0.05 },
        { location: [40.7128, -74.006], size: 0.05 },
    ],
    onRender: () => undefined,
    phi: 0,
    theta: 0.25,
    width: 800,
}

interface SaveDataNavigator extends Navigator {
    connection?: { saveData?: boolean }
}

export function HeroGlobe(): null | ReactElement {
    const [ready, setReady] = useState(false)
    useEffect(() => {
        if (!canAnimate()) return undefined
        const show = () => {
            setReady(true)
        }
        if (!('requestIdleCallback' in window)) {
            const timer = setTimeout(show, IDLE_TIMEOUT_MS)
            return () => {
                clearTimeout(timer)
            }
        }
        const id = window.requestIdleCallback(show, {
            timeout: IDLE_TIMEOUT_MS,
        })
        return () => {
            window.cancelIdleCallback(id)
        }
    }, [])
    if (!ready) return null
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -bottom-72 size-[46rem] opacity-80">
            <Globe className="max-w-none" config={CONFIG} />
        </div>
    )
}

function canAnimate(): boolean {
    const { connection, hardwareConcurrency } = navigator as SaveDataNavigator
    return (
        window.matchMedia(WIDE_SCREEN).matches &&
        !window.matchMedia(REDUCED_MOTION).matches &&
        connection?.saveData !== true &&
        hardwareConcurrency >= MIN_CORES
    )
}
