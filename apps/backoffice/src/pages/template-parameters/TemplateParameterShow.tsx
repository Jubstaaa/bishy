import type { EmployeeGetTemplateParameterByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    localizedItems,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'
import { FIELD_TYPES } from '@/enumOptions'
import { OptionLabel } from '@/OptionLabel'

export function TemplateParameterShow() {
    return (
        <ShowPage<EmployeeGetTemplateParameterByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/template-parameters"
                    deletable
                    editable
                    id={id}
                    resource="templateParameters"
                />
            )}
            items={record => [
                {
                    label: t('backoffice.templateParameters.columns.tag'),
                    value: record.tag,
                },
                {
                    label: t('backoffice.templateParameters.columns.fieldType'),
                    value: (
                        <OptionLabel
                            options={FIELD_TYPES}
                            value={record.fieldType}
                        />
                    ),
                },
                {
                    label: t(
                        'backoffice.templateParameters.columns.databaseField'
                    ),
                    value: record.databaseField ?? '-',
                },
                {
                    label: t('backoffice.templateParameters.columns.status'),
                    value: <StatusChip status={record.status} />,
                },
                {
                    label: t(
                        'backoffice.templateParameters.columns.createDate'
                    ),
                    value: formatDateTime(record.createDate),
                },
                ...localizedItems(record.localizations, [
                    {
                        label: t('backoffice.templateParameters.columns.name'),
                        name: 'name',
                    },
                ]),
            ]}
            title={t('backoffice.templateParameters.show.title')}
        />
    )
}
