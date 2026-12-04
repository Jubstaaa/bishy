import {
    customerTransferCancelFiatDepositMutation,
    customerTransferCompleteFiatDepositMutation,
    customerTransferUpdateFiatDepositAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { t } from '@/copy'
import { MoneyFlow } from '@/money/money-flow'
import { BankCardStep } from '@/pages/deposit/bank-card-step'
import { openThreeDSecure } from '@/pages/deposit/three-d-secure'

export function CardDepositPage() {
    const update = useMutation({
        ...customerTransferUpdateFiatDepositAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferCompleteFiatDepositMutation(),
        meta: { silent: true },
    })
    const cancel = useMutation({
        ...customerTransferCancelFiatDepositMutation(),
        meta: { silent: true },
    })
    return (
        <MoneyFlow
            cancel={token => cancel.mutateAsync({ query: { token } })}
            complete={token => complete.mutateAsync({ query: { token } })}
            copy={{
                confirm: t('customer.deposit.card.confirm'),
                done: t('customer.deposit.card.done'),
                doneHint: t('customer.deposit.card.doneHint'),
                recipient: t('customer.deposit.card.recipient'),
                title: t('customer.deposit.card.title'),
            }}
            onCompleted={openThreeDSecure}
            renderStart={begin => <BankCardStep onStarted={begin} />}
            updateAmount={async (token, { amount }) => {
                const review = await update.mutateAsync({
                    body: { amount },
                    query: { token },
                })
                return { ...review, label: review.name }
            }}
            withNote={false}
        />
    )
}
