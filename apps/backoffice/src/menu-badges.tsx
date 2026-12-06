import {
    employeeCallRequestGetNewCallRequestCountOptions,
    employeeFeedbackGetUnresolvedFeedbackCountOptions,
} from '@bishy/api/shell'
import { CountBadge } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'

export function NewCallRequestBadge() {
    const { data } = useQuery(
        employeeCallRequestGetNewCallRequestCountOptions()
    )
    return (
        <CountBadge count={data} label={t('backoffice.badges.callRequests')} />
    )
}

export function UnresolvedFeedbackBadge() {
    const { data } = useQuery(
        employeeFeedbackGetUnresolvedFeedbackCountOptions()
    )
    return <CountBadge count={data} label={t('backoffice.badges.feedbacks')} />
}
