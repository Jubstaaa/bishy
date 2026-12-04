import { formatDateTime, ModalDialog } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'

import { t } from '@/copy'
import { useUnauthorizedAttempts } from '@/shell/unauthorized-attempts'

export function UnauthorizedAttemptsDialog() {
    const { attempts, dismiss } = useUnauthorizedAttempts()
    return (
        <ModalDialog
            className="sm:max-w-md"
            description={t('customer.gates.attempts.description')}
            onOpenChange={open => {
                if (!open) dismiss()
            }}
            open={attempts.length > 0}
            title={t('customer.gates.attempts.title')}>
            <ul className="flex flex-col gap-1 text-sm">
                {attempts.map(({ date, operatingSystem }) => (
                    <li key={`${date}-${operatingSystem}`}>
                        {t('customer.gates.attempts.item', {
                            date: formatDateTime(date),
                            system: operatingSystem,
                        })}
                    </li>
                ))}
            </ul>
            <Button onClick={dismiss} size="lg" type="button">
                {t('customer.gates.attempts.ok')}
            </Button>
        </ModalDialog>
    )
}
