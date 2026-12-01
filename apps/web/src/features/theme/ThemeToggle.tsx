'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import { useTheme, writeThemePreference } from '@bishy/ui/theme-preference'

export function ThemeToggle(): ReactElement {
    const t = getTranslator()
    const isDark = useTheme() === 'dark'
    return (
        <button
            aria-label={t(isDark ? 'theme.light' : 'theme.dark')}
            className="text-default-400 hover:text-foreground flex size-8 items-center justify-center rounded-full"
            onClick={() => {
                writeThemePreference(isDark ? 'light' : 'dark')
            }}
            type="button">
            <span
                aria-hidden
                className={`size-5 ${isDark ? 'icon-[solar--sun-linear]' : 'icon-[solar--moon-linear]'}`}
            />
        </button>
    )
}
