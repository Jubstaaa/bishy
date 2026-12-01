import { ButtonUtility } from '@bishy/ui/kit'
import { useTheme, writeThemePreference } from '@bishy/ui/theme-preference'
import { Moon01, Sun } from '@untitledui/icons'

import { t } from '../copy'

export function ThemeToggle() {
    const isDark = useTheme() === 'dark'
    return (
        <ButtonUtility
            color="tertiary"
            icon={isDark ? Sun : Moon01}
            onClick={() => {
                writeThemePreference(isDark ? 'light' : 'dark')
            }}
            tooltip={t(isDark ? 'theme.light' : 'theme.dark')}
        />
    )
}
