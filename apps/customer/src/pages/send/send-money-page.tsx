import {
    customerTransferCancelFiatTransferMutation,
    customerTransferCompleteFiatTransferMutation,
    customerTransferCreateFiatTransferMutation,
    customerTransferUpdateFiatTransferAmountMutation,
} from '@bishy/api'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { AddAsFriendField } from '@/money/add-as-friend-field'
import { MoneyFlow } from '@/money/money-flow'
import { RecipientStep } from '@/money/recipient-step'

export function SendMoneyPage() {
    const [addAsFriend, setAddAsFriend] = useState(false)
    const create = useMutation({
        ...customerTransferCreateFiatTransferMutation(),
        meta: { silent: true },
    })
    const update = useMutation({
        ...customerTransferUpdateFiatTransferAmountMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerTransferCompleteFiatTransferMutation(),
        meta: { silent: true },
    })
    const cancel = useMutation({
        ...customerTransferCancelFiatTransferMutation(),
        meta: { silent: true },
    })
    return (
        <MoneyFlow
            cancel={token => cancel.mutateAsync({ query: { token } })}
            complete={token =>
                complete.mutateAsync({ query: { addAsFriend, token } })
            }
            copy={{
                confirm: t('customer.send.confirm'),
                done: t('customer.send.done'),
                doneHint: t('customer.send.doneHint'),
                recipient: t('customer.send.review.recipient'),
                title: t('customer.send.title'),
            }}
            renderReviewExtra={({ canAddAsFriend }) =>
                canAddAsFriend ? (
                    <AddAsFriendField
                        checked={addAsFriend}
                        onChange={setAddAsFriend}
                    />
                ) : null
            }
            renderStart={begin => (
                <RecipientStep
                    create={async query => {
                        const created = await create.mutateAsync({ query })
                        return {
                            currency: created.currency,
                            expireDate: created.expireDate,
                            label: `${created.name} ${created.surname}`,
                            token: created.token,
                        }
                    }}
                    onStarted={begin}
                />
            )}
            updateAmount={async (token, { amount, description }) => {
                const review = await update.mutateAsync({
                    body: { amount, description },
                    query: { token },
                })
                return {
                    ...review,
                    label: `${review.name} ${review.surname}`,
                }
            }}
        />
    )
}
