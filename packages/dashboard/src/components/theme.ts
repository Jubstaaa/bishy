import { useSyncExternalStore } from 'react'

export type Theme = 'dark' | 'light'

const STORAGE_KEY = 'bishy.theme'
const DARK_QUERY = '(prefers-color-scheme: dark)'

const listeners = new Set<() => void>()

export function setTheme(theme: Theme): void {
    try {
        localStorage.setItem(STORAGE_KEY, theme)
    } catch {
        document.documentElement.dataset.theme = theme
    }
    listeners.forEach(listener => {
        listener()
    })
}

export function useTheme(): Theme {
    return useSyncExternalStore(subscribe, currentTheme)
}

function currentTheme(): Theme {
    return storedTheme() ?? (matchMedia(DARK_QUERY).matches ? 'dark' : 'light')
}

function storedTheme(): Theme | undefined {
    try {
        const value = localStorage.getItem(STORAGE_KEY)
        return value === 'dark' || value === 'light' ? value : undefined
    } catch {
        return undefined
    }
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener)
    const media = matchMedia(DARK_QUERY)
    media.addEventListener('change', listener)
    return () => {
        listeners.delete(listener)
        media.removeEventListener('change', listener)
    }
}
