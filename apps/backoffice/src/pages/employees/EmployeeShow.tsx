import type { EmployeeGetEmployeeByIdViewModel } from '@bishy/api'

import {
    formatDateTime,
    RecordActions,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function EmployeeShow() {
    return (
        <ShowPage<EmployeeGetEmployeeByIdViewModel>
            actions={({ id }) => (
                <RecordActions
                    basePath="/employees"
                    deletable
                    editable
                    id={id}
                    resource="employees"
                />
            )}
            items={employee => [
                {
                    label: t('backoffice.employees.columns.name'),
                    value: `${employee.name} ${employee.surname}`,
                },
                {
                    label: t('backoffice.employees.columns.email'),
                    value: employee.email,
                },
                {
                    label: t('backoffice.employees.columns.phone'),
                    value: `${employee.dialCode} ${employee.phone}`,
                },
                {
                    label: t('backoffice.employees.columns.role'),
                    value: employee.role.name,
                },
                {
                    label: t('backoffice.employees.columns.status'),
                    value: <StatusChip status={employee.status} />,
                },
                {
                    label: t('backoffice.employees.columns.createDate'),
                    value: formatDateTime(employee.createDate),
                },
            ]}
            title={t('backoffice.employees.show.title')}
        />
    )
}
