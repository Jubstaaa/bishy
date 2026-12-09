import { fireEvent, render, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/features/scene/card-scene', () => ({
    default: () => <canvas data-testid="scene" />,
}))

function mediaQueries(matching: readonly string[]) {
    vi.stubGlobal('matchMedia', (query: string) => ({
        addEventListener: vi.fn(),
        matches: matching.includes(query),
        media: query,
        removeEventListener: vi.fn(),
    }))
}

async function stage() {
    vi.resetModules()
    const { HeroStage } = await import('@/features/scene/hero-stage')
    return render(
        <HeroStage fallback={<span aria-label="Bishy Kart" role="img" />}>
            <h1>Benim Param</h1>
        </HeroStage>
    )
}

const HARDWARE =
    'ANGLE (Apple, ANGLE Metal Renderer: Apple M2, Unspecified Version)'
const SWIFTSHADER =
    'ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (LLVM 10.0.0) (0x0000C0DE)), SwiftShader driver)'

function webGl2(available: boolean, renderer = HARDWARE) {
    const context = {
        getExtension: () => ({ UNMASKED_RENDERER_WEBGL: 0x9246 }),
        getParameter: () => renderer,
        RENDERER: 0x1f01,
    } as unknown as WebGL2RenderingContext
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(
        (kind: string) => (available && kind === 'webgl2' ? context : null)
    )
}

afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    vi.useRealTimers()
})

describe('HeroStage', () => {
    it('keeps only the card image when the visitor prefers reduced motion', async () => {
        vi.useFakeTimers()
        webGl2(true)
        mediaQueries([
            '(min-width: 1024px)',
            '(prefers-reduced-motion: reduce)',
        ])
        const { container, getByRole } = await stage()
        await vi.runAllTimersAsync()
        expect(container.querySelector('canvas')).toBeNull()
        expect(getByRole('img', { name: 'Bishy Kart' })).toBeTruthy()
    })

    it('keeps only the card image on a narrow screen', async () => {
        vi.useFakeTimers()
        webGl2(true)
        mediaQueries([])
        const { container } = await stage()
        await vi.runAllTimersAsync()
        expect(container.querySelector('canvas')).toBeNull()
    })

    it('keeps only the card image without WebGL 2', async () => {
        vi.useFakeTimers()
        webGl2(false)
        mediaQueries(['(min-width: 1024px)'])
        const { container } = await stage()
        await vi.runAllTimersAsync()
        expect(container.querySelector('canvas')).toBeNull()
    })

    it('keeps only the card image when WebGL 2 is drawn by a software rasteriser', async () => {
        vi.useFakeTimers()
        webGl2(true, SWIFTSHADER)
        mediaQueries(['(min-width: 1024px)'])
        const { container } = await stage()
        await vi.runAllTimersAsync()
        expect(container.querySelector('canvas')).toBeNull()
    })

    it('adds the 3D scene, hidden from assistive technology, on the first pointer move on a capable wide screen', async () => {
        webGl2(true)
        mediaQueries(['(min-width: 1024px)'])
        const { findByTestId } = await stage()
        fireEvent.pointerMove(window)
        const scene = await findByTestId('scene')
        expect(scene.closest('[aria-hidden="true"]')).not.toBeNull()
    })

    it('adds the 3D scene after five seconds without interaction', async () => {
        vi.useFakeTimers()
        webGl2(true)
        mediaQueries(['(min-width: 1024px)'])
        const { container } = await stage()
        await vi.advanceTimersByTimeAsync(4900)
        expect(container.querySelector('canvas')).toBeNull()
        await vi.advanceTimersByTimeAsync(200)
        vi.useRealTimers()
        await waitFor(() => {
            expect(container.querySelector('canvas')).not.toBeNull()
        })
    })
})
