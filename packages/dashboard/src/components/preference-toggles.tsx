import { storedLocale, storeLocale } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import { ThemeToggle } from '@bishy/ui/components/theme-toggle'

import { t } from '../copy'

const LANGUAGE_NAMES = { en: 'English', tr: 'Türkçe' } as const

export function PreferenceToggles() {
    const next = storedLocale() === 'tr' ? 'en' : 'tr'
    return (
        <>
            <Button
                className="font-semibold"
                lang={next}
                onClick={() => {
                    storeLocale(next)
                    window.location.reload()
                }}
                size="sm"
                title={t('dashboard.shell.switchLanguage')}
                type="button"
                variant="ghost">
                {next.toUpperCase()}
                <span className="sr-only"> {LANGUAGE_NAMES[next]}</span>
            </Button>
            <ThemeToggle label={t('dashboard.shell.toggleTheme')} />
        </>
    )
}
