import { Button } from '@bishy/ui/components/button'
import { Moon, Sun } from 'lucide-react'

import { t } from '../copy'
import { setTheme, useTheme } from './theme'

export function ThemeToggle() {
    const isDark = useTheme() === 'dark'
    return (
        <Button
            aria-label={t(
                isDark
                    ? 'dashboard.shell.theme.light'
                    : 'dashboard.shell.theme.dark'
            )}
            onClick={() => {
                setTheme(isDark ? 'light' : 'dark')
            }}
            size="icon"
            variant="ghost">
            {isDark ? <Sun /> : <Moon />}
        </Button>
    )
}
