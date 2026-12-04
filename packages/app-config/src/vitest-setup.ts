import { configure } from '@testing-library/react'

configure({ asyncUtilTimeout: 5000 })

class ResizeObserverStub {
    disconnect(): void {
        return undefined
    }
    observe(): void {
        return undefined
    }
    unobserve(): void {
        return undefined
    }
}

globalThis.ResizeObserver = ResizeObserverStub

Object.assign(Element.prototype, {
    hasPointerCapture: () => false,
    releasePointerCapture: () => undefined,
    scrollIntoView: () => undefined,
    setPointerCapture: () => undefined,
})
