import { formatDateTime } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@bishy/ui/components/dialog'

import { t } from '@/copy'
import { useUnauthorizedAttempts } from '@/shell/unauthorizedAttempts'

export function UnauthorizedAttemptsDialog() {
    const { attempts, dismiss } = useUnauthorizedAttempts()
    return (
        <Dialog
            onOpenChange={open => {
                if (!open) dismiss()
            }}
            open={attempts.length > 0}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>
                        {t('customer.gates.attempts.title')}
                    </DialogTitle>
                    <DialogDescription>
                        {t('customer.gates.attempts.description')}
                    </DialogDescription>
                </DialogHeader>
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
                <DialogFooter>
                    <Button onClick={dismiss}>
                        {t('customer.gates.attempts.ok')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
