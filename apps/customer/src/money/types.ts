import type { BasicCurrencyViewModel } from '@bishy/api'
import type { ReactNode } from 'react'

import type { AmountSubmission } from '@/money/amount'

export interface FlowReview {
    amount: number
    canAddAsFriend?: boolean
    currency: BasicCurrencyViewModel
    description?: null | string
    expireDate?: string
    fee: number
    label: string
    token: string
    total: number
}

export interface FlowSession {
    currency: BasicCurrencyViewModel
    expireDate?: string
    label: string
    token: string
}

export interface MoneyFlowCopy {
    confirm: string
    done: string
    doneHint: string
    recipient: string
    title: string
}

export interface MoneyFlowProps {
    cancel: (token: string) => Promise<unknown>
    complete: (token: string) => Promise<unknown>
    copy: MoneyFlowCopy
    onCompleted?: (result: unknown) => void
    renderAmountExtra?: () => ReactNode
    renderReviewExtra?: (review: FlowReview) => ReactNode
    renderStart: (begin: (start: FlowReview | FlowSession) => void) => ReactNode
    updateAmount?: (
        token: string,
        values: AmountSubmission
    ) => Promise<FlowReview>
    withNote?: boolean
}
