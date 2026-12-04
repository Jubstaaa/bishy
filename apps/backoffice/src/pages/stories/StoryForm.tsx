import type { z } from 'zod'

import {
    zEmployeeCreateStoryModel,
    zEmployeeUpdateStoryModel,
} from '@bishy/api/schemas'
import {
    DateTimeFormField,
    DEFAULT_LOCALIZATIONS,
    type FormMode,
    FormPage,
    LocalizationFields,
    SelectFormField,
    STATUS_OPTIONS,
    TextFormField,
    useResourceForm,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import { t } from '@/copy'
import { PLATFORM_TYPES, STORY_TYPES, USER_TYPES } from '@/enumOptions'

type Values = z.infer<typeof zEmployeeCreateStoryModel> &
    z.infer<typeof zEmployeeUpdateStoryModel>

const SCHEMAS = {
    create: zEmployeeCreateStoryModel,
    edit: zEmployeeUpdateStoryModel,
}

export function StoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                content: '',
                localizations: DEFAULT_LOCALIZATIONS as never,
                platformType: 0,
                sequence: 0,
                type: 0,
                userType: 0,
            },
            mode,
            resource: 'stories',
            schemas: SCHEMAS,
        }
    )
    const { options: categories } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        pagination: { pageSize: 100 },
        resource: 'storyCategories',
    })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.stories.${mode}.title`)}>
            <SelectFormField
                control={control}
                label={t('backoffice.stories.columns.category')}
                name="storyCategoryId"
                options={categories}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.stories.columns.type')}
                name="type"
                options={STORY_TYPES}
            />
            <TextFormField
                control={control}
                label={t('backoffice.stories.columns.content')}
                name="content"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.stories.columns.startDate')}
                name="startDate"
            />
            <DateTimeFormField
                clearable
                control={control}
                label={t('backoffice.stories.columns.endDate')}
                name="endDate"
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.stories.columns.sequence')}
                name="sequence"
                type="number"
            />
            <SelectFormField
                control={control}
                label={t('backoffice.stories.columns.userType')}
                name="userType"
                options={USER_TYPES}
            />
            <SelectFormField
                control={control}
                label={t('backoffice.stories.columns.platformType')}
                name="platformType"
                options={PLATFORM_TYPES}
            />
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.stories.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        label: t('backoffice.stories.columns.description'),
                        multiline: true,
                        name: 'description',
                    },
                    {
                        file: true,
                        label: t('backoffice.stories.columns.file'),
                        name: 'file',
                    },
                ]}
            />
        </FormPage>
    )
}
