import { afterEach, describe, expect, it, vi } from 'vitest'

import { SITE_SETTINGS } from '@/site/site-settings'

import {
    metaPixelSnippet,
    trackPageView,
    trackVposApplyCompleted,
} from './meta-pixel-events'

afterEach(() => {
    delete window.fbq
})

describe('metaPixelSnippet', () => {
    it('loads the Facebook script and initialises the given pixel only', () => {
        const snippet = metaPixelSnippet(SITE_SETTINGS.metaPixelId)
        expect(snippet).toContain(
            'https://connect.facebook.net/en_US/fbevents.js'
        )
        expect(snippet).toContain(`fbq('init', '${SITE_SETTINGS.metaPixelId}')`)
        expect(snippet).not.toContain('PageView')
    })
})

describe('events', () => {
    it('does nothing while the pixel is not loaded', () => {
        expect(trackPageView()).toBe(false)
        expect(() => {
            trackVposApplyCompleted()
        }).not.toThrow()
    })

    it('reports a page view', () => {
        window.fbq = vi.fn()
        expect(trackPageView()).toBe(true)
        expect(window.fbq).toHaveBeenCalledExactlyOnceWith('track', 'PageView')
    })

    it('reports the completed VPOS application without any parameter', () => {
        window.fbq = vi.fn()
        trackVposApplyCompleted()
        expect(window.fbq).toHaveBeenCalledExactlyOnceWith(
            'trackCustom',
            'VPosApplyCompleted'
        )
    })
})
