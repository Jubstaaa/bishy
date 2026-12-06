import { FeedbackStatus } from '@bishy/api'

import { t } from '@/copy'

export function feedbackStatusLabel(status: FeedbackStatus): string {
    return status === FeedbackStatus.IN_PROGRESS
        ? t('customer.feedback.status.open')
        : t('customer.feedback.status.answered')
}
