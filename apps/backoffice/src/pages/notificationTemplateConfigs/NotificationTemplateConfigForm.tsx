import type { z } from 'zod'

import {
    zEmployeeCreateNotificationTemplateConfigModel,
    zEmployeeUpdateNotificationTemplateConfigModel,
} from '@bishy/api/schemas'
import {
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'

import { t } from '@/copy'

type Values = z.infer<typeof zEmployeeCreateNotificationTemplateConfigModel> &
    z.infer<typeof zEmployeeUpdateNotificationTemplateConfigModel>

const SCHEMAS = {
    create: zEmployeeCreateNotificationTemplateConfigModel,
    edit: zEmployeeUpdateNotificationTemplateConfigModel,
}

export function NotificationTemplateConfigForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: { localizations: DEFAULT_LOCALIZATIONS as never },
            mode,
            resource: 'notificationTemplateConfigs',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.notificationTemplateConfigs.${mode}.title`)}>
            {mode === 'create' ? (
                <></>
            ) : (
                <>
                    <SelectFormField
                        control={control}
                        label={t(
                            'backoffice.notificationTemplateConfigs.columns.status'
                        )}
                        name="status"
                        options={STATUS_OPTIONS}
                    />
                </>
            )}
            <TextFormField
                control={control}
                label={t(
                    'backoffice.notificationTemplateConfigs.columns.sound'
                )}
                name="sound"
            />
            <TextFormField
                control={control}
                label={t(
                    'backoffice.notificationTemplateConfigs.columns.androidChannelId'
                )}
                name="androidChannelId"
            />
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t(
                            'backoffice.notificationTemplateConfigs.columns.title'
                        ),
                        name: 'title',
                    },
                ]}
            />
        </FormPage>
    )
}
