import {
    customerTransferCancelFiatTransferMutation,
    customerTransferCompleteFiatTransferMutation,
    customerTransferUpdateFiatTransferAmountMutation,
} from '@bishy/api'
import { Field, FieldLabel } from '@bishy/ui/components/field'
import { Switch } from '@bishy/ui/components/switch'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { MoneyFlow } from '@/money/MoneyFlow'
import { RecipientStep } from '@/pages/send/RecipientStep'

export function SendMoneyPage() {
    const [addAsFriend, setAddAsFriend] = useState(false)
    const update = useMutation(
        customerTransferUpdateFiatTransferAmountMutation()
    )
    const complete = useMutation(customerTransferCompleteFiatTransferMutation())
    const cancel = useMutation(customerTransferCancelFiatTransferMutation())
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
                    <Field orientation="horizontal">
                        <Switch
                            checked={addAsFriend}
                            id="add-as-friend"
                            onCheckedChange={setAddAsFriend}
                        />
                        <FieldLabel htmlFor="add-as-friend">
                            {t('customer.send.addAsFriend')}
                        </FieldLabel>
                    </Field>
                ) : null
            }
            renderStart={begin => <RecipientStep onStarted={begin} />}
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
