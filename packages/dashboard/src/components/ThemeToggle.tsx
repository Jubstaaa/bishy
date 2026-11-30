import { Button } from '@heroui/react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

import { t } from '../copy'

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const isDark = resolvedTheme === 'dark'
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
