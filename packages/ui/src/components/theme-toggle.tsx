'use client'

import type { ReactElement } from 'react'

import { cn } from 'cn'
import { MoonIcon, SunIcon } from 'lucide-react'
import { useTheme } from 'next-themes'

import { Button } from './button'

export function ThemeToggle({
    className,
    label,
}: {
    className?: string
    label: string
}): ReactElement {
    const { resolvedTheme, setTheme } = useTheme()
    return (
        <Button
            aria-label={label}
            className={cn('relative rounded-xl', className)}
            onClick={() => {
                setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')
            }}
            size="icon"
            title={label}
            variant="ghost">
            <SunIcon className="size-5 scale-100 rotate-0 transition-transform dark:scale-0 dark:-rotate-90" />
            <MoonIcon className="absolute size-5 scale-0 rotate-90 transition-transform dark:scale-100 dark:rotate-0" />
        </Button>
    )
}
