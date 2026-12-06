import type { Control } from 'react-hook-form'

import {
    DateTimeFormField,
    SelectFormField,
    TextFormField,
} from '@bishy/dashboard'
import { useSelect } from '@refinedev/core'

import type { StoryValues } from '@/pages/stories/story-values'

import { t } from '@/copy'
import { PLATFORM_TYPES, STORY_TYPES, USER_TYPES } from '@/enum-options'

const PAGE = { pageSize: 100 }

export function StorySettingsFields({
    control,
}: {
    control: Control<StoryValues>
}) {
    const { options: categories } = useSelect({
        optionLabel: 'title',
        optionValue: 'id',
        pagination: PAGE,
        resource: 'storyCategories',
    })
    return (
        <>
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
            <TextFormField
                control={control}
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
            <DateTimeFormField
                control={control}
                label={t('backoffice.stories.columns.startDate')}
                name="startDate"
            />
            <DateTimeFormField
                control={control}
                label={t('backoffice.stories.columns.endDate')}
                name="endDate"
            />
        </>
    )
}
