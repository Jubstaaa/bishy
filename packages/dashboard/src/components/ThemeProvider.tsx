import { type ReactNode, useLayoutEffect } from 'react'

import { useTheme } from './theme'

export function ThemeProvider({ children }: { children: ReactNode }) {
    const theme = useTheme()
    useLayoutEffect(() => {
        const root = document.documentElement
        root.classList.toggle('dark', theme === 'dark')
        root.classList.toggle('light', theme === 'light')
        root.dataset.theme = theme
        root.style.colorScheme = theme
    }, [theme])
    return children
}
