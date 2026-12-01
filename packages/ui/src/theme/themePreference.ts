import Cookies from 'js-cookie'
import { useSyncExternalStore } from 'react'

import { DARK_QUERY, LEGACY_THEME_KEY, THEME_COOKIE } from './themeBoot'

export type Theme = 'dark' | 'light'
export type ThemePreference = 'system' | Theme

const SHARED_DOMAIN = 'bishy.com.tr'
const ONE_YEAR_IN_SECONDS = 60 * 60 * 24 * 365

const listeners = new Set<() => void>()

export function migrateLegacyTheme(): void {
    const legacy = takeLegacyTheme()
    if (legacy !== undefined && Cookies.get(THEME_COOKIE) === undefined) {
        writeThemePreference(legacy)
    }
}

export function readTheme(): Theme {
    return resolveTheme(readThemePreference())
}

export function readThemePreference(): ThemePreference {
    return parsePreference(Cookies.get(THEME_COOKIE)) ?? 'system'
}

export function useTheme(): Theme {
    return useSyncExternalStore(subscribe, readTheme, () => 'light')
}

export function writeThemePreference(preference: ThemePreference): void {
    Cookies.set(THEME_COOKIE, preference, cookieAttributes(location))
    applyTheme(readTheme())
    listeners.forEach(listener => {
        listener()
    })
}

function applyTheme(theme: Theme): void {
    const root = document.documentElement
    root.classList.toggle('dark', theme === 'dark')
    root.classList.toggle('light', theme === 'light')
    root.dataset.theme = theme
    root.style.colorScheme = theme
}

function cookieAttributes({
    hostname,
    protocol,
}: Pick<Location, 'hostname' | 'protocol'>): Cookies.CookieAttributes {
    const shared =
        hostname === SHARED_DOMAIN || hostname.endsWith(`.${SHARED_DOMAIN}`)
    return {
        ...(shared ? { domain: SHARED_DOMAIN } : {}),
        'max-age': String(ONE_YEAR_IN_SECONDS),
        'path': '/',
        'sameSite': 'Lax',
        'secure': protocol === 'https:',
    }
}

function parsePreference(value: null | string | undefined) {
    return value === 'dark' || value === 'light' || value === 'system'
        ? value
        : undefined
}

function resolveTheme(preference: ThemePreference): Theme {
    if (preference !== 'system') return preference
    return matchMedia(DARK_QUERY).matches ? 'dark' : 'light'
}

function subscribe(listener: () => void): () => void {
    const onSystemChange = () => {
        if (readThemePreference() === 'system') applyTheme(readTheme())
        listener()
    }
    listeners.add(listener)
    const media = matchMedia(DARK_QUERY)
    media.addEventListener('change', onSystemChange)
    return () => {
        listeners.delete(listener)
        media.removeEventListener('change', onSystemChange)
    }
}

function takeLegacyTheme(): ThemePreference | undefined {
    try {
        const value = localStorage.getItem(LEGACY_THEME_KEY)
        localStorage.removeItem(LEGACY_THEME_KEY)
        return parsePreference(value)
    } catch {
        return undefined
    }
}
