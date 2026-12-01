import type { CustomerGetIncomingTransferRequestsViewModel } from '@bishy/api'
import type { ReactNode } from 'react'

import { formatAmount, formatDateTime } from '@bishy/dashboard'

export function RequestRow({
    actions,
    request: { amount, currency, date, description, name, surname },
}: {
    actions: ReactNode
    request: Pick<
        CustomerGetIncomingTransferRequestsViewModel,
        'amount' | 'currency' | 'date' | 'description' | 'name' | 'surname'
    >
}) {
    return (
        <div className="flex flex-col gap-3 rounded-2xl bg-ui-primary p-4 shadow-xs ring-1 ring-ui-secondary sm:flex-row sm:items-center">
            <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-ui-primary">
                    {name} {surname}
                </p>
                <p className="truncate text-sm text-tertiary">
                    {formatDateTime(date)}
                    {description ? ` · ${description}` : ''}
                </p>
            </div>
            <p className="font-semibold text-ui-primary tabular-nums">
                {formatAmount(amount, currency)}
            </p>
            <div className="flex gap-2">{actions}</div>
        </div>
    )
}
