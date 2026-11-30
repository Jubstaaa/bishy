import { Button } from '@heroui/react'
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
            isIconOnly
            onPress={() => {
                setTheme(isDark ? 'light' : 'dark')
            }}
            variant="ghost">
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </Button>
    )
}
