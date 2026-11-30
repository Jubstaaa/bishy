import type { FeedbackStatus } from '@bishy/api'

import { t } from '@/copy'

export function feedbackStatusLabel(status: FeedbackStatus): string {
    return status === 0
        ? t('customer.feedback.status.open')
        : t('customer.feedback.status.answered')
}
