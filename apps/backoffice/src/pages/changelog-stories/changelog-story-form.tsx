import type { z } from 'zod'

import {
    zEmployeeCreateChangelogStoryModel,
    zEmployeeUpdateChangelogStoryModel,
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

type Values = z.infer<typeof zEmployeeCreateChangelogStoryModel> &
    z.infer<typeof zEmployeeUpdateChangelogStoryModel>

const STORY_ASPECT = 9 / 21

const SCHEMAS = {
    create: zEmployeeCreateChangelogStoryModel,
    edit: zEmployeeUpdateChangelogStoryModel,
}

const LOCALIZED = [
    {
        imageAspect: STORY_ASPECT,
        imageUrlField: 'imageUrl',
        label: t('backoffice.changelogStories.columns.file'),
        name: 'file',
        videoUrlField: 'videoUrl',
    },
]

const VERSIONS = [
    'iosAppVersion',
    'androidAppVersion',
    'harmonyOsAppVersion',
] as const

export function ChangelogStoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                localizations: DEFAULT_LOCALIZATIONS as never,
                sequence: 0,
            },
            mode,
            resource: 'changelogStories',
            schemas: SCHEMAS,
        }
    )
    return (
        <FormPage
            isLoading={isLoading}
            isPending={isPending}
            onSubmit={onSubmit}
            title={t(`backoffice.changelogStories.${mode}.title`)}>
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.changelogStories.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <TextFormField
                control={control}
                label={t('backoffice.changelogStories.columns.name')}
                name="name"
            />
            {VERSIONS.map(version => (
                <TextFormField
                    control={control}
                    key={version}
                    label={t(`backoffice.changelogStories.columns.${version}`)}
                    name={version}
                />
            ))}
            <TextFormField
                control={control}
                label={t('backoffice.changelogStories.columns.sequence')}
                name="sequence"
                type="number"
            />
            <LocalizationFields control={control} fields={LOCALIZED} />
        </FormPage>
    )
}
