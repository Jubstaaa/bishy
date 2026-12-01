import { act, renderHook } from '@testing-library/react'
import Cookies from 'js-cookie'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { LEGACY_THEME_KEY, THEME_BOOT_SCRIPT, THEME_COOKIE } from './themeBoot'
import {
    migrateLegacyTheme,
    readThemePreference,
    useTheme,
    writeThemePreference,
} from './themePreference'

const media = { changeListeners: new Set<() => void>(), matches: false }

function runBootScript(): void {
    // eslint-disable-next-line @typescript-eslint/no-implied-eval -- runs the inline boot script as the browser does
    const boot = new Function(THEME_BOOT_SCRIPT) as () => void
    boot()
}

function setSystemDark(matches: boolean): void {
    media.matches = matches
    media.changeListeners.forEach(listener => {
        listener()
    })
}

beforeEach(() => {
    vi.stubGlobal('matchMedia', () => ({
        addEventListener: (_type: string, listener: () => void) => {
            media.changeListeners.add(listener)
        },
        get matches() {
            return media.matches
        },
        removeEventListener: (_type: string, listener: () => void) => {
            media.changeListeners.delete(listener)
        },
    }))
})

afterEach(() => {
    Cookies.remove(THEME_COOKIE, { path: '/' })
    localStorage.clear()
    document.documentElement.className = ''
    delete document.documentElement.dataset.theme
    media.changeListeners.clear()
    media.matches = false
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
})

describe('theme preference', () => {
    it('defaults to system', () => {
        expect(readThemePreference()).toBe('system')
    })

    it('reads the shared cookie', () => {
        document.cookie = `${THEME_COOKIE}=dark; path=/`
        expect(readThemePreference()).toBe('dark')
    })

    it('ignores an unknown cookie value', () => {
        document.cookie = `${THEME_COOKIE}=sepia; path=/`
        expect(readThemePreference()).toBe('system')
    })

    it('writes a host-only cookie on localhost', () => {
        const set = vi.spyOn(Cookies, 'set')
        writeThemePreference('dark')
        expect(set).toHaveBeenCalledWith(THEME_COOKIE, 'dark', {
            'max-age': '31536000',
            'path': '/',
            'sameSite': 'Lax',
            'secure': false,
        })
        expect(readThemePreference()).toBe('dark')
    })

    it('shares the cookie across bishy.com.tr subdomains over https', () => {
        vi.stubGlobal('location', {
            hostname: 'test-app.bishy.com.tr',
            protocol: 'https:',
        })
        const set = vi.spyOn(Cookies, 'set').mockReturnValue(undefined)
        writeThemePreference('light')
        expect(set).toHaveBeenCalledWith(THEME_COOKIE, 'light', {
            'domain': 'bishy.com.tr',
            'max-age': '31536000',
            'path': '/',
            'sameSite': 'Lax',
            'secure': true,
        })
    })

    it('does not share the cookie with a look-alike domain', () => {
        vi.stubGlobal('location', {
            hostname: 'evilbishy.com.tr',
            protocol: 'https:',
        })
        const set = vi.spyOn(Cookies, 'set').mockReturnValue(undefined)
        writeThemePreference('light')
        expect(set.mock.calls[0]?.[2]).not.toHaveProperty('domain')
    })
})

describe('useTheme', () => {
    it('follows the system while the preference is system', () => {
        const { result } = renderHook(() => useTheme())
        expect(result.current).toBe('light')
        act(() => {
            setSystemDark(true)
        })
        expect(result.current).toBe('dark')
    })

    it('keeps an explicit choice when the system changes', () => {
        const { result } = renderHook(() => useTheme())
        act(() => {
            writeThemePreference('light')
            setSystemDark(true)
        })
        expect(result.current).toBe('light')
        expect(document.documentElement.dataset.theme).toBe('light')
    })

    it('applies a new choice to the document', () => {
        writeThemePreference('dark')
        const root = document.documentElement
        expect(root.classList.contains('dark')).toBe(true)
        expect(root.classList.contains('light')).toBe(false)
        expect(root.dataset.theme).toBe('dark')
        expect(root.style.colorScheme).toBe('dark')
    })

    it('applies a system change to the document while on system', () => {
        renderHook(() => useTheme())
        act(() => {
            setSystemDark(true)
        })
        expect(document.documentElement.dataset.theme).toBe('dark')
    })
})

describe('migrateLegacyTheme', () => {
    it('moves the old dashboard choice into the cookie once', () => {
        localStorage.setItem(LEGACY_THEME_KEY, 'dark')
        migrateLegacyTheme()
        expect(readThemePreference()).toBe('dark')
        expect(localStorage.getItem(LEGACY_THEME_KEY)).toBeNull()
    })

    it('keeps an existing cookie over the old value', () => {
        document.cookie = `${THEME_COOKIE}=light; path=/`
        localStorage.setItem(LEGACY_THEME_KEY, 'dark')
        migrateLegacyTheme()
        expect(readThemePreference()).toBe('light')
        expect(localStorage.getItem(LEGACY_THEME_KEY)).toBeNull()
    })
})

describe('boot script', () => {
    it('applies the cookie before the app runs', () => {
        document.cookie = `${THEME_COOKIE}=dark; path=/`
        runBootScript()
        expect(document.documentElement.classList.contains('dark')).toBe(true)
        expect(document.documentElement.dataset.theme).toBe('dark')
    })

    it('falls back to the old dashboard value', () => {
        localStorage.setItem(LEGACY_THEME_KEY, 'dark')
        runBootScript()
        expect(document.documentElement.dataset.theme).toBe('dark')
    })

    it('follows the system without a stored choice', () => {
        media.matches = true
        runBootScript()
        expect(document.documentElement.dataset.theme).toBe('dark')
    })

    it('follows the system when the cookie says system', () => {
        document.cookie = `${THEME_COOKIE}=system; path=/`
        localStorage.setItem(LEGACY_THEME_KEY, 'dark')
        runBootScript()
        expect(document.documentElement.dataset.theme).toBe('light')
    })
})
