import type { EmployeeCreateCurrencyModel } from '@bishy/api'
import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import {
    changelogStories,
    sampleSplash,
    sampleWheel,
    stories,
    storyCategories,
} from './appContentFixtures'
import {
    collectionHandlers,
    contains,
    matchesNumber,
    withDefaultLanguage,
} from './collection'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

const fresh = (id: string) => ({
    createDate: new Date().toISOString(),
    id,
    status: 0 as const,
})

export function appContentHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        ...collectionHandlers(
            {
                ...common,
                build: (body: object, id) => ({
                    ...sampleSplash,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.splashes = rows),
                matches: (row, query) =>
                    contains(row.name, query.get('NameQuery')) &&
                    matchesNumber(row.status, query.get('Status')),
                route: '/Employee/Splashes',
                rows: () => state.splashes,
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: object, id) => ({
                    ...sampleWheel,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.fortuneWheels = rows),
                matches: (row, query) =>
                    matchesNumber(row.sequence, query.get('Sequence')),
                route: '/Employee/FortuneWheels',
                rows: () => state.fortuneWheels,
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: object, id) => ({
                    ...changelogStories[0]!,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.changelogStories = rows),
                matches: (row, query) =>
                    contains(row.name, query.get('NameQuery')),
                route: '/Employee/ChangelogStories',
                rows: () => state.changelogStories,
                toListItem: row => ({
                    ...row,
                    imageUrl: row.localizations[0]?.imageUrl ?? {},
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: object, id) => ({
                    ...stories[0]!,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.stories = rows),
                matches: (row, query) =>
                    contains(row.content, query.get('ContentQuery')) &&
                    matchesNumber(
                        row.platformType,
                        query.get('EntityPlatformType')
                    ),
                route: '/Employee/Stories',
                rows: () => state.stories,
                toListItem: row => ({
                    ...row,
                    description: row.localizations[0]?.description ?? '',
                    imageUrl: row.localizations[0]?.imageUrl ?? {},
                    storyCategoryId: row.storyCategory.id,
                    storyCategoryTitle: row.storyCategory.title,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: object, id) => ({
                    ...storyCategories[0]!,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.storyCategories = rows),
                matches: (row, query) =>
                    contains(
                        withDefaultLanguage(row.localizations).title,
                        query.get('TitleQuery')
                    ),
                route: '/Employee/StoryCategories',
                rows: () => state.storyCategories,
                toListItem: row => {
                    const own = withDefaultLanguage(row.localizations)
                    return {
                        ...row,
                        darkImageUrl: own.darkImageUrl,
                        lightImageUrl: own.lightImageUrl,
                        title: own.title,
                    }
                },
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers({
            ...common,
            commit: rows => (state.userFortuneWheels = rows),
            matches: (row, query) =>
                contains(
                    `${row.name ?? ''} ${row.surname ?? ''}`,
                    query.get('FullNameQuery')
                ) && matchesNumber(row.type, query.get('FortuneWheelType')),
            route: '/Employee/UserFortuneWheels',
            rows: () => state.userFortuneWheels,
        }),
        ...collectionHandlers(
            {
                ...common,
                build: (body: EmployeeCreateCurrencyModel, id) => ({
                    ...body,
                    ...fresh(id),
                    accountImageUrl: {
                        large: 'https://cdn.bishy.example/new-account.png',
                    },
                    localizations: body.localizations.map(item => ({
                        ...item,
                        ...fresh(crypto.randomUUID()),
                    })),
                }),
                commit: rows => (state.currencies = rows),
                matches: (row, query) =>
                    contains(row.code, query.get('CodeQuery')) &&
                    contains(
                        withDefaultLanguage(row.localizations).title,
                        query.get('TitleQuery')
                    ),
                route: '/Employee/Currencies',
                rows: () => state.currencies,
                toListItem: row => {
                    const own = withDefaultLanguage(row.localizations)
                    return { ...row, symbol: own.symbol, title: own.title }
                },
            },
            ALL_OPERATIONS
        ),
    ]
}
