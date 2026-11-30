import type { StatusTone } from '@bishy/dashboard'

import { t } from '@/copy'

export interface ToneOption {
    label: string
    tone: StatusTone
    value: number
}

export const FEEDBACK_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.feedbacks.status.inProgress'),
        tone: 'warning',
        value: 0,
    },
    {
        label: t('backoffice.feedbacks.status.resolved'),
        tone: 'success',
        value: 1,
    },
]

export const CALL_REQUEST_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.callRequests.status.pending'),
        tone: 'warning',
        value: 0,
    },
    {
        label: t('backoffice.callRequests.status.unanswered'),
        tone: 'danger',
        value: 1,
    },
    {
        label: t('backoffice.callRequests.status.busy'),
        tone: 'neutral',
        value: 2,
    },
    {
        label: t('backoffice.callRequests.status.called'),
        tone: 'success',
        value: 3,
    },
]
