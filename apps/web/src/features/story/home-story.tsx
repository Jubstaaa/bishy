import type { Locale } from '@bishy/i18n'
import type { ReactElement, ReactNode } from 'react'

import { getMessages, getTranslator } from '@bishy/i18n/catalog'
import Link from 'next/link'

import type { Cashback } from '@/lib/api-types'

import { StoreButtons } from '@/components/layout/store-buttons'
import { toBrands } from '@/features/home/brands'
import { type ChapterContent, StoryStage } from '@/features/story/story-stage'
import { localePath } from '@/i18n/locale-path'

const STORY_CHAPTERS = ['cashback', 'transfer', 'security'] as const

export function HomeStory({
    cashbacks,
    locale,
}: {
    cashbacks: readonly Cashback[]
    locale: Locale
}): ReactElement {
    const t = getTranslator(locale)
    const story = getMessages(locale).home.story
    const brands = toBrands(cashbacks, locale)
    const chapters: ChapterContent = {
        app: (
            <ChapterText
                body={story.app.body}
                eyebrow={story.app.eyebrow}
                title={story.app.title}>
                <StoreButtons />
            </ChapterText>
        ),
        ...Object.fromEntries(
            STORY_CHAPTERS.map(id => [
                id,
                <ChapterText
                    body={story[id].body}
                    eyebrow={story[id].eyebrow}
                    key={id}
                    title={story[id].title}
                />,
            ])
        ),
        wallet: (
            <div className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-left">
                <Link
                    className="group inline-flex items-center gap-2 rounded-full border bg-background/60 py-1 ps-1 pe-3 text-sm backdrop-blur transition-colors hover:bg-muted"
                    href={localePath(locale, '/cashback')}>
                    <span className="rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                        %
                    </span>
                    {t('home.hero.cashbackLink')}
                    <span
                        aria-hidden
                        className="icon-[lucide--chevron-right] size-4 transition-transform group-hover:translate-x-0.5"
                    />
                </Link>
                <h1
                    className="max-w-xl text-5xl font-medium tracking-tight text-balance md:text-6xl xl:text-7xl"
                    id="hero-title">
                    <span className="text-muted-foreground">
                        {t('home.hero.title')}
                    </span>{' '}
                    {t('home.hero.titleStrong')}
                </h1>
                <p className="hidden max-w-lg text-lg text-balance text-muted-foreground sm:block">
                    {t('home.hero.body')}
                </p>
                <StoreButtons />
            </div>
        ),
    } as ChapterContent
    return (
        <StoryStage
            chapters={chapters}
            layers={story.layers}
            screen={{ brands, copy: story.screen }}
            scrollHint={story.scrollHint}
        />
    )
}

function ChapterText({
    body,
    children,
    eyebrow,
    title,
}: {
    body: string
    children?: ReactNode
    eyebrow: string
    title: string
}): ReactElement {
    return (
        <div className="flex flex-col items-center gap-5 text-center lg:items-start lg:text-left">
            <p className="text-sm font-medium text-primary-ink">{eyebrow}</p>
            <h2 className="max-w-xl text-4xl font-medium tracking-tight text-balance lg:text-6xl">
                {title}
            </h2>
            <p className="max-w-lg text-lg text-balance text-muted-foreground">
                {body}
            </p>
            {children}
        </div>
    )
}
