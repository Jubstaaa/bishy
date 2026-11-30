import type { EmployeeGetSplashByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    ImageThumb,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function SplashShow() {
    return (
        <ShowPage<EmployeeGetSplashByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/splashes"
                    deletable
                    editable
                    id={id}
                    resource="splashes"
                />
            )}
            items={splash => [
                {
                    label: t('backoffice.splashes.columns.image'),
                    value: <ImageThumb image={splash.imageUrl} />,
                },
                {
                    label: t('backoffice.splashes.columns.name'),
                    value: splash.name,
                },
                {
                    label: t('backoffice.splashes.columns.startDate'),
                    value: formatDateTime(splash.startDate),
                },
                {
                    label: t('backoffice.splashes.columns.endDate'),
                    value: formatDateTime(splash.endDate),
                },
                {
                    label: t('backoffice.splashes.columns.onlyUseTime'),
                    value: t(
                        splash.onlyUseTime
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.splashes.columns.status'),
                    value: <StatusChip status={splash.status} />,
                },
                {
                    label: t('backoffice.splashes.columns.createDate'),
                    value: formatDateTime(splash.createDate),
                },
            ]}
            title={t('backoffice.splashes.show.title')}
        />
    )
}
