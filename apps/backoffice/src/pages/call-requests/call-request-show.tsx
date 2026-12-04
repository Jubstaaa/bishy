import type { EmployeeGetCallRequestByIdViewModel } from '@bishy/api'

import { formatDateTime, RecordActions, ShowPage } from '@bishy/dashboard'

import { t } from '@/copy'
import { CALL_REQUEST_STATUSES } from '@/enum-options'
import { OptionBadge } from '@/option-badge'

export function CallRequestShow() {
    return (
        <ShowPage<EmployeeGetCallRequestByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/call-requests"
                    editable
                    id={id}
                    resource="callRequests"
                />
            )}
            items={request => [
                {
                    label: t('backoffice.callRequests.columns.name'),
                    value: `${request.name} ${request.surname}`,
                },
                {
                    label: t('backoffice.callRequests.columns.phone'),
                    value: request.phone,
                },
                {
                    label: t(
                        'backoffice.callRequests.columns.callRequestStatus'
                    ),
                    value: (
                        <OptionBadge
                            options={CALL_REQUEST_STATUSES}
                            value={request.callRequestStatus}
                        />
                    ),
                },
                {
                    label: t('backoffice.callRequests.columns.callCount'),
                    value: request.callCount,
                },
                {
                    label: t('backoffice.callRequests.columns.createDate'),
                    value: formatDateTime(request.createDate),
                },
            ]}
            title={t('backoffice.callRequests.show.title')}
        />
    )
}
