import { ButtonUtility } from '@bishy/ui/kit'
import { Moon01, Sun } from '@untitledui/icons'

import { t } from '../copy'
import { setTheme, useTheme } from './theme'

export function ThemeToggle() {
    const isDark = useTheme() === 'dark'
    return (
        <ButtonUtility
            color="tertiary"
            icon={isDark ? Sun : Moon01}
            onClick={() => {
                setTheme(isDark ? 'light' : 'dark')
            }}
            tooltip={t(
                isDark
                    ? 'dashboard.shell.theme.light'
                    : 'dashboard.shell.theme.dark'
            )}
        />
    )
}
