import {
    customerTransferRequestCompleteTransferRequestMutation,
    customerTransferRequestCreateTransferRequestMutation,
    customerTransferRequestUpdateTransferRequestAmountMutation,
    EntityStatus,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { t } from '@/copy'
import { MoneyFlow } from '@/money/money-flow'
import { RecipientStep } from '@/money/recipient-step'

const METHODS = ['phone', 'email', 'accountCode'] as const

export function NewRequestPage() {
    const create = useMutation({
        ...customerTransferRequestCreateTransferRequestMutation(),
        meta: { silent: true },
    })
    const update = useMutation({
        ...customerTransferRequestUpdateTransferRequestAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferRequestCompleteTransferRequestMutation(),
        meta: { silent: true },
    })
    return (
        <MoneyFlow
            cancel={() => Promise.resolve()}
            complete={token => complete.mutateAsync({ query: { token } })}
            copy={{
                confirm: t('customer.requests.new.confirm'),
                done: t('customer.requests.new.done'),
                doneHint: t('customer.requests.new.doneHint'),
                recipient: t('customer.requests.new.recipient'),
                title: t('customer.requests.new.title'),
            }}
            renderStart={begin => (
                <RecipientStep
                    create={async query => {
                        const created = await create.mutateAsync({ query })
                        return {
                            currency: created.currency,
                            label: `${created.name} ${created.surname}`,
                            token: created.token,
                        }
                    }}
                    methods={METHODS}
                    onStarted={begin}
                />
            )}
            updateAmount={async (token, { amount, description }) => {
                const review = await update.mutateAsync({
                    body: {
                        amount,
                        createDate: new Date().toISOString(),
                        description,
                        status: EntityStatus.ACTIVE,
                    },
                    query: { token },
                })
                return {
                    ...review,
                    fee: 0,
                    label: `${review.name} ${review.surname}`,
                    total: review.amount,
                }
            }}
        />
    )
}
