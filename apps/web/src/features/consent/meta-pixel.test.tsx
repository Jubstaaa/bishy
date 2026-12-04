import { cleanup, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { CONSENT_KEY } from '@/features/consent/consent'
import { CONTRACT_PATH } from '@/features/documents/contract'
import { SITE_SETTINGS } from '@/site/site-settings'

import { MetaPixel } from './meta-pixel'

const navigation = vi.hoisted(() => ({ pathname: '/' }))

vi.mock('next/navigation', () => ({ usePathname: () => navigation.pathname }))

const pixelScripts = () =>
    document.querySelectorAll('script[data-nscript="afterInteractive"]')

beforeEach(() => {
    navigation.pathname = '/'
    localStorage.clear()
})

afterEach(() => {
    cleanup()
    document.querySelectorAll('script').forEach(script => {
        script.remove()
    })
    delete window.fbq
})

describe('MetaPixel', () => {
    it('loads nothing before the visitor chooses', () => {
        render(<MetaPixel />)
        expect(pixelScripts()).toHaveLength(0)
    })

    it('loads nothing after the visitor declines', () => {
        localStorage.setItem(CONSENT_KEY, 'declined')
        render(<MetaPixel />)
        expect(pixelScripts()).toHaveLength(0)
    })

    it('loads the pixel with the configured id after the visitor accepts', () => {
        localStorage.setItem(CONSENT_KEY, 'accepted')
        render(<MetaPixel />)
        const [script] = pixelScripts()
        expect(script?.textContent).toContain(
            `fbq('init', '${SITE_SETTINGS.metaPixelId}')`
        )
    })

    it('loads nothing on the contract page even after accepting', () => {
        localStorage.setItem(CONSENT_KEY, 'accepted')
        navigation.pathname = CONTRACT_PATH
        render(<MetaPixel />)
        expect(pixelScripts()).toHaveLength(0)
    })
})
