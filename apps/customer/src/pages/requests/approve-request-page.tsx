import {
    customerTransferCancelFiatTransferMutation,
    customerTransferCompleteFiatTransferMutation,
    customerTransferCreateFiatTransferWithTransferRequestMutation,
    customerTransferRequestGetTransferRequestsCustomerTransferRequestsByIdOptions,
} from '@bishy/api'
import { notify, PendingButton, StateMessage } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { useMutation, useQuery } from '@tanstack/react-query'
import { useState } from 'react'
import { useParams } from 'react-router'

import type { FlowReview } from '@/money/types'

import { t } from '@/copy'
import { AddAsFriendField } from '@/money/add-as-friend-field'
import { MoneyFlow } from '@/money/money-flow'
import { RequestRow } from '@/pages/requests/request-row'

export function ApproveRequestPage() {
    const { id = '' } = useParams()
    const [addAsFriend, setAddAsFriend] = useState(false)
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
                confirm: t('customer.requests.approve.confirm'),
                done: t('customer.requests.approve.done'),
                doneHint: t('customer.requests.approve.doneHint'),
                recipient: t('customer.requests.approve.recipient'),
                title: t('customer.requests.approve.title'),
            }}
            renderReviewExtra={({ canAddAsFriend }) =>
                canAddAsFriend ? (
                    <AddAsFriendField
                        checked={addAsFriend}
                        onChange={setAddAsFriend}
                    />
                ) : null
            }
            renderStart={begin => <ApproveStart id={id} onStarted={begin} />}
        />
    )
}

function ApproveStart({
    id,
    onStarted,
}: {
    id: string
    onStarted: (review: FlowReview) => void
}) {
    const {
        data: request,
        isError,
        refetch,
    } = useQuery(
        customerTransferRequestGetTransferRequestsCustomerTransferRequestsByIdOptions(
            { path: { id } }
        )
    )
    const create = useMutation({
        ...customerTransferCreateFiatTransferWithTransferRequestMutation(),
        meta: { silent: true },
    })
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    if (!request) return null
    return (
        <div className="flex flex-col gap-4">
            <RequestRow actions={null} request={request} />
            <PendingButton
                className="self-start"
                isPending={create.isPending}
                onClick={() => {
                    void create
                        .mutateAsync({ query: { TransferRequestId: id } })
                        .then(created => {
                            onStarted({
                                ...created,
                                label: `${created.name} ${created.surname}`,
                            })
                        })
                        .catch((error: unknown) => {
                            notify({
                                message: apiErrorMessage(error),
                                type: 'error',
                            })
                        })
                }}
                size="lg">
                {t('customer.requests.approve.start')}
            </PendingButton>
        </div>
    )
}
