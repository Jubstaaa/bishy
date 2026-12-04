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

type Values = z.infer<typeof zEmployeeUpdateChangelogStoryModel>

const SCHEMAS = {
    create: zEmployeeCreateChangelogStoryModel,
    edit: zEmployeeUpdateChangelogStoryModel,
}

const VERSIONS = [
    'iosAppVersion',
    'androidAppVersion',
    'harmonyOsAppVersion',
] as const

export function ChangelogStoryForm({ mode }: { mode: FormMode }) {
    const { control, isLoading, isPending, onSubmit } = useResourceForm<Values>(
        {
            createDefaults: {
                androidAppVersion: '',
                harmonyOsAppVersion: '',
                iosAppVersion: '',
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
            <TextFormField
                control={control}
                label={t('backoffice.changelogStories.columns.name')}
                name="name"
            />
            <TextFormField
                control={control}
                inputMode="numeric"
                label={t('backoffice.changelogStories.columns.sequence')}
                name="sequence"
                type="number"
            />
            {VERSIONS.map(version => (
                <TextFormField
                    control={control}
                    key={version}
                    label={t(`backoffice.changelogStories.columns.${version}`)}
                    name={version}
                />
            ))}
            {mode === 'edit' ? (
                <SelectFormField
                    control={control}
                    label={t('backoffice.changelogStories.columns.status')}
                    name="status"
                    options={STATUS_OPTIONS}
                />
            ) : null}
            <LocalizationFields
                control={control}
                fields={[
                    {
                        file: true,
                        label: t('backoffice.changelogStories.columns.file'),
                        name: 'file',
                    },
                ]}
            />
        </FormPage>
    )
}
