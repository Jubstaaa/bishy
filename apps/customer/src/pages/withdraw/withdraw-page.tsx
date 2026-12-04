import {
    customerTransferCancelFiatWithdrawMutation,
    customerTransferCompleteFiatWithdrawMutation,
    customerTransferUpdateFiatWithdrawAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'

import { t } from '@/copy'
import { MoneyFlow } from '@/money/money-flow'
import { BankAccountStep } from '@/pages/withdraw/bank-account-step'

export function WithdrawPage() {
    const update = useMutation({
        ...customerTransferUpdateFiatWithdrawAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferCompleteFiatWithdrawMutation(),
        meta: { silent: true },
    })
    const cancel = useMutation({
        ...customerTransferCancelFiatWithdrawMutation(),
        meta: { silent: true },
    })
    return (
        <MoneyFlow
            cancel={token => cancel.mutateAsync({ query: { token } })}
            complete={token => complete.mutateAsync({ query: { token } })}
            copy={{
                confirm: t('customer.withdraw.confirm'),
                done: t('customer.withdraw.done'),
                doneHint: t('customer.withdraw.doneHint'),
                recipient: t('customer.withdraw.recipient'),
                title: t('customer.withdraw.title'),
            }}
            renderStart={begin => <BankAccountStep onStarted={begin} />}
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
