import { formatDateTime } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Dialog, Modal, ModalOverlay } from '@bishy/ui/kit'

import { t } from '@/copy'
import { useUnauthorizedAttempts } from '@/shell/unauthorizedAttempts'

export function UnauthorizedAttemptsDialog() {
    const { attempts, dismiss } = useUnauthorizedAttempts()
    return (
        <ModalOverlay
            isDismissable
            isOpen={attempts.length > 0}
            onOpenChange={open => {
                if (!open) dismiss()
            }}>
            <Modal className="max-w-md">
                <Dialog aria-label={t('customer.gates.attempts.title')}>
                    <div className="flex flex-col gap-4 p-6">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-lg font-semibold text-ui-primary">
                                {t('customer.gates.attempts.title')}
                            </h2>
                            <p className="text-sm text-tertiary">
                                {t('customer.gates.attempts.description')}
                            </p>
                        </div>
                        <ul className="flex flex-col gap-1 text-sm text-ui-secondary">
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
                    </div>
                </Dialog>
            </Modal>
        </ModalOverlay>
    )
}
