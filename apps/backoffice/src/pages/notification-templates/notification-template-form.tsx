import type { z } from 'zod'

import { EntityPlatformType, NotificationType, UserType } from '@bishy/api'
import {
    zEmployeeCreateNotificationTemplateModel,
    zEmployeeUpdateNotificationTemplateModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import { t } from '@/copy'
import { NOTIFICATION_TYPES, PLATFORM_TYPES, USER_TYPES } from '@/enum-options'

type Values = z.infer<typeof zEmployeeCreateNotificationTemplateModel> &
    z.infer<typeof zEmployeeUpdateNotificationTemplateModel>

const SCHEMAS = {
    create: zEmployeeCreateNotificationTemplateModel,
    edit: zEmployeeUpdateNotificationTemplateModel,
}

export function NotificationTemplateForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                platformType: EntityPlatformType.ALL,
                type: NotificationType.NONE,
                userType: UserType.CUSTOMER,
            },
            mode,
            resource: 'notificationTemplates',
            schemas: SCHEMAS,
        }
    )
    const { options: notificationTemplateConfigsOptions } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'notificationTemplateConfigs',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.notificationTemplates.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t(
                            'backoffice.notificationTemplates.columns.status'
                        )}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <SelectFormField
                control={control}
                label={t(
                    'backoffice.notificationTemplates.columns.notificationTemplateConfigId'
                )}
                name="notificationTemplateConfigId"
                options={notificationTemplateConfigsOptions}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.notificationTemplates.columns.type')}
                name="type"
                options={NOTIFICATION_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.notificationTemplates.columns.userType')}
                name="userType"
                options={USER_TYPES}
            />
            <SelectFormField
                control={control}
                label={t(
                    'backoffice.notificationTemplates.columns.platformType'
                )}
                name="platformType"
                options={PLATFORM_TYPES}
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t(
                            'backoffice.notificationTemplates.columns.title'
                        ),
                        name: 'title',
                    },
                    {
                        label: t(
                            'backoffice.notificationTemplates.columns.content'
                        ),
                        multiline: true,
                        name: 'content',
                    },
                ]}
            />
        </FormPage>
    )
}
