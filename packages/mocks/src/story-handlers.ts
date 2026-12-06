import type {
    EmployeeCreateChangelogStoryModel,
    EmployeeCreateStoryCategoryModel,
    EmployeeCreateStoryModel,
} from '@bishy/api'
import type { HttpHandler } from 'msw'

import { EntityStatus, FileType } from '@bishy/api'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import {
    collectionHandlers,
    contains,
    matchesNumber,
    withDefaultLanguage,
} from './collection'
import { sampleStory } from './story-fixtures'

interface Common {
    guarded: Guarded
    path: Path
}

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

const NEW_IMAGE = { large: 'https://cdn.bishy.example/new-story.png' }
const NEW_VIDEO = 'https://storage.googleapis.com/bishy/new-story.mp4'

const fresh = (id: string) => ({
    createDate: new Date().toISOString(),
    id,
    status: EntityStatus.ACTIVE,
})

export function storyHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        ...storyCategoryHandlers(common, state),
        ...storyListHandlers(common, state),
        ...changelogStoryHandlers(common, state),
    ]
}

function changelogStoryHandlers(
    common: Common,
    state: MockApiState
): HttpHandler[] {
    return collectionHandlers(
        {
            ...common,
            build: (body: EmployeeCreateChangelogStoryModel, id) => ({
                ...fresh(id),
                androidAppVersion: body.androidAppVersion,
                harmonyOsAppVersion: body.harmonyOsAppVersion,
                iosAppVersion: body.iosAppVersion,
                localizations: body.localizations.map(uploaded),
                name: body.name,
                sequence: state.changelogStories.length + 1,
                status: body.status,
            }),
            commit: rows => (state.changelogStories = rows),
            matches: (row, query) =>
                contains(row.name, query.get('NameQuery')) &&
                matchesNumber(row.status, query.get('Status')),
            route: '/Employee/ChangelogStories',
            rows: () => state.changelogStories,
            toListItem: row => {
                const own = withDefaultLanguage(row.localizations)
                return {
                    ...row,
                    imageUrl: own.imageUrl,
                    videoUrl: own.videoUrl,
                }
            },
        },
        ALL_OPERATIONS
    )
}

function storyCategoryHandlers(
    common: Common,
    state: MockApiState
): HttpHandler[] {
    return collectionHandlers(
        {
            ...common,
            build: (body: EmployeeCreateStoryCategoryModel, id) => ({
                ...fresh(id),
                localizations: body.localizations.map(item => ({
                    ...fresh(crypto.randomUUID()),
                    darkImageUrl: NEW_IMAGE,
                    languageCode: item.languageCode,
                    lightImageUrl: NEW_IMAGE,
                    title: item.title ?? '',
                })),
                sequence: state.storyCategories.length + 1,
                status: body.status,
            }),
            commit: rows => (state.storyCategories = rows),
            matches: (row, query) =>
                contains(
                    withDefaultLanguage(row.localizations).title,
                    query.get('TitleQuery')
                ) && matchesNumber(row.status, query.get('Status')),
            route: '/Employee/StoryCategories',
            rows: () => state.storyCategories,
            toListItem: row => ({
                ...row,
                ...withDefaultLanguage(row.localizations),
                id: row.id,
            }),
        },
        ALL_OPERATIONS
    )
}

function storyListHandlers(common: Common, state: MockApiState): HttpHandler[] {
    return collectionHandlers(
        {
            ...common,
            build: (body: EmployeeCreateStoryModel, id) => ({
                ...fresh(id),
                content: body.content,
                endDate: body.endDate,
                localizations: body.localizations.map(item => ({
                    ...uploaded(item),
                    description: item.description,
                })),
                platformType: body.platformType,
                sequence: state.stories.length + 1,
                startDate: body.startDate,
                status: body.status,
                storyCategory: sampleStory.storyCategory,
                type: body.type,
                userType: body.userType,
            }),
            commit: rows => (state.stories = rows),
            matches: (row, query) =>
                contains(row.content, query.get('ContentQuery')) &&
                matchesNumber(row.status, query.get('Status')) &&
                matchesNumber(
                    row.platformType,
                    query.get('EntityPlatformType')
                ),
            route: '/Employee/Stories',
            rows: () => state.stories,
            toListItem: row => {
                const own = withDefaultLanguage(row.localizations)
                return {
                    ...row,
                    description: own.description ?? '',
                    imageUrl: own.imageUrl,
                    storyCategoryId: row.storyCategory.id,
                    storyCategoryTitle: row.storyCategory.title,
                    videoUrl: own.videoUrl,
                }
            },
        },
        ALL_OPERATIONS
    )
}

function uploaded({
    fileType,
    languageCode,
}: {
    fileType: FileType
    languageCode: string
}) {
    return {
        ...fresh(crypto.randomUUID()),
        languageCode,
        ...(fileType === FileType.VIDEO
            ? { imageUrl: {}, videoUrl: NEW_VIDEO }
            : { imageUrl: NEW_IMAGE, videoUrl: null }),
    }
}
