import { storedLocale, storeLocale } from '@bishy/i18n'
import { Button } from '@bishy/ui/components/button'
import { ThemeToggle } from '@bishy/ui/components/theme-toggle'

import { t } from '../copy'

export function PreferenceToggles() {
    const next = storedLocale() === 'tr' ? 'en' : 'tr'
    return (
        <>
            <Button
                aria-label={t('dashboard.shell.switchLanguage')}
                className="font-semibold"
                lang={next}
                onClick={() => {
                    storeLocale(next)
                    window.location.reload()
                }}
                size="sm"
                type="button"
                variant="ghost">
                {next.toUpperCase()}
            </Button>
            <ThemeToggle label={t('dashboard.shell.toggleTheme')} />
        </>
    )
}
