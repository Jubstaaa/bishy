import type { EmployeeGetReferenceCodeByIdViewModel } from '@bishy/api'

import {
    ConfirmDialog,
    formatDateTime,
    formatMoney,
    LinkButton,
    ShowPage,
    StatusChip,
} from '@bishy/dashboard'
import { Button } from '@heroui/react'
import { CanAccess, useDelete, useGo } from '@refinedev/core'

import { t } from '@/copy'

const LIST_PATH = '/reference-codes'

export function ReferenceCodeShow() {
    const {
        mutate: remove,
        mutation: { isPending },
    } = useDelete()
    const go = useGo()
    return (
        <ShowPage<EmployeeGetReferenceCodeByIdViewModel>
            actions={({ id }) => (
                <>
                    <LinkButton to={LIST_PATH}>
                        {t('backoffice.common.back')}
                    </LinkButton>
                    <CanAccess action="edit" resource="referenceCodes">
                        <LinkButton to={`${LIST_PATH}/edit/${id}`}>
                            {t('backoffice.common.edit')}
                        </LinkButton>
                    </CanAccess>
                    <CanAccess action="delete" resource="referenceCodes">
                        <ConfirmDialog
                            isPending={isPending}
                            onConfirm={() => {
                                remove(
                                    { id, resource: 'referenceCodes' },
                                    {
                                        onSuccess: () => {
                                            go({
                                                to: LIST_PATH,
                                                type: 'replace',
                                            })
                                        },
                                    }
                                )
                            }}>
                            <Button variant="danger">
                                {t('backoffice.common.delete')}
                            </Button>
                        </ConfirmDialog>
                    </CanAccess>
                </>
            )}
            items={code => [
                {
                    label: t('backoffice.referenceCodes.columns.code'),
                    value: code.code,
                },
                {
                    label: t(
                        'backoffice.referenceCodes.columns.referrerAmount'
                    ),
                    value: formatMoney(code.referrerAmount),
                },
                {
                    label: t(
                        'backoffice.referenceCodes.columns.referredAmount'
                    ),
                    value: formatMoney(code.referredAmount),
                },
                {
                    label: t('backoffice.referenceCodes.columns.isDefault'),
                    value: t(
                        code.isDefault
                            ? 'backoffice.common.yes'
                            : 'backoffice.common.no'
                    ),
                },
                {
                    label: t('backoffice.referenceCodes.columns.status'),
                    value: <StatusChip status={code.status} />,
                },
                {
                    label: t('backoffice.referenceCodes.columns.createDate'),
                    value: formatDateTime(code.createDate),
                },
            ]}
            title={t('backoffice.referenceCodes.show.title')}
        />
    )
}
