import { StateMessage } from '@bishy/dashboard'
import { useState } from 'react'

import type { FlowSession } from '@/money/types'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import {
    RECIPIENT_METHODS,
    type RecipientMethod,
    type RecipientQuery,
} from '@/money/recipient'
import { RecipientForm } from '@/money/RecipientForm'
import { RecipientFriends } from '@/money/RecipientFriends'

export function RecipientStep({
    create,
    methods = RECIPIENT_METHODS,
    onStarted,
}: {
    create: (
        query: RecipientQuery & { AccountId: string }
    ) => Promise<FlowSession>
    methods?: readonly RecipientMethod[]
    onStarted: (session: FlowSession) => void
}) {
    const { defaultAccount, isError, refetch } = useAccounts()
    const [error, setError] = useState<null | string>(null)
    if (isError)
        return (
            <StateMessage
                isError
                onRetry={() => {
                    void refetch()
                }}
            />
        )
    const begin = async (recipient: RecipientQuery) => {
        if (!defaultAccount) return
        try {
            onStarted(
                await create({ ...recipient, AccountId: defaultAccount.id })
            )
        } catch (failure) {
            setError(
                failure instanceof Error
                    ? failure.message
                    : t('customer.money.error')
            )
        }
    }
    return (
        <div className="flex flex-col gap-6">
            <RecipientForm
                disabled={!defaultAccount}
                error={error}
                methods={methods}
                onBegin={begin}
                onError={setError}
            />
            <RecipientFriends
                onPick={friendId => {
                    void begin({ FriendId: friendId })
                }}
            />
        </div>
    )
}
