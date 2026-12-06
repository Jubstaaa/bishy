import type { EmployeeGetFeedbackByIdViewModel } from '@bishy/api'

import { FeedbackStatus } from '@bishy/api'
import { formatDateTime, RecordActions, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { FEEDBACK_STATUSES } from '@/enum-options'
import { OptionBadge } from '@/option-badge'
import { FeedbackReplyActions } from '@/pages/feedbacks/feedback-reply-actions'

export function FeedbackShow() {
    return (
        <ShowPage<EmployeeGetFeedbackByIdViewModel>
            actions={feedback => (
                <>
                    <RecordActions
                        basePath="/feedbacks"
                        deletable
                        editable={
                            feedback.feedbackStatus ===
                            FeedbackStatus.IN_PROGRESS
                        }
                        editLabel={t('backoffice.feedbacks.show.reply')}
                        id={feedback.id}
                        resource="feedbacks"
                    />
                    {feedback.feedbackStatus === FeedbackStatus.IN_PROGRESS ? (
                        <FeedbackReplyActions feedback={feedback} />
                    ) : null}
                </>
            )}
            items={feedback => [
                {
                    label: t('backoffice.feedbacks.columns.customer'),
                    value: `${feedback.customerName} ${feedback.customerSurname}`,
                },
                {
                    label: t('backoffice.feedbacks.columns.accountCode'),
                    value: feedback.customerAccountCode,
                },
                {
                    label: t('backoffice.feedbacks.columns.phone'),
                    value: feedback.phone,
                },
                {
                    label: t('backoffice.feedbacks.columns.feedbackStatus'),
                    value: (
                        <OptionBadge
                            options={FEEDBACK_STATUSES}
                            value={feedback.feedbackStatus}
                        />
                    ),
                },
                {
                    label: t('backoffice.feedbacks.columns.title'),
                    value: feedback.title,
                },
                {
                    label: t('backoffice.feedbacks.columns.message'),
                    value: feedback.message,
                },
                {
                    label: t('backoffice.feedbacks.columns.defaultResponse'),
                    value: feedback.defaultResponse,
                },
                {
                    label: t('backoffice.feedbacks.columns.response'),
                    value: feedback.response ?? '-',
                },
                {
                    label: t('backoffice.feedbacks.columns.date'),
                    value: formatDateTime(feedback.date),
                },
            ]}
            title={t('backoffice.feedbacks.show.title')}
        />
    )
}
