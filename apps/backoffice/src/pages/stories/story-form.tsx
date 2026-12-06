import { EntityPlatformType, StoryType, UserType } from '@bishy/api'
import {
    zEmployeeCreateStoryModel,
    zEmployeeUpdateStoryModel,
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

import type { StoryValues } from '@/pages/stories/story-values'

import { t } from '@/copy'
import { StorySettingsFields } from '@/pages/stories/story-settings-fields'

const STORY_ASPECT = 9 / 21

const SCHEMAS = {
    create: zEmployeeCreateStoryModel,
    edit: zEmployeeUpdateStoryModel,
}

const LOCALIZED = [
    {
        label: t('backoffice.stories.columns.description'),
        multiline: true,
        name: 'description',
    },
    {
        imageAspect: STORY_ASPECT,
        imageUrlField: 'imageUrl',
        label: t('backoffice.stories.columns.file'),
        name: 'file',
        videoUrlField: 'videoUrl',
    },
]

export function StoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } =
        useResourceForm<StoryValues>({
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                platformType: EntityPlatformType.ALL,
                sequence: 0,
                type: StoryType.NONE,
                userType: UserType.CUSTOMER,
            },
            mode,
            nestedIds: { storyCategoryId: 'storyCategory' },
            resource: 'stories',
            schemas: SCHEMAS,
        })
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.stories.${mode}.title`)}>
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.stories.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <StorySettingsFields control={control} />
            <LocalizationFields control={control} fields={LOCALIZED} />
        </FormPage>
    )
}
