import { customerStoryGetStoriesOptions } from '@bishy/api'
import { imageUrlOf } from '@bishy/dashboard'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { StoryViewer } from '@/pages/home/StoryViewer'

const WEB_PLATFORM = 1

const storiesOptions = () =>
    customerStoryGetStoriesOptions({
        headers: { 'Platform-Type': WEB_PLATFORM },
    })

export function StoriesRow() {
    const queryClient = useQueryClient()
    const { data } = useQuery(storiesOptions())
    const [opened, setOpened] = useState<number>()
    const categories = (data ?? [])
        .filter(({ stories }) => stories.length > 0)
        .sort((first, second) => first.sequence - second.sequence)
    if (categories.length === 0) return null
    return (
        <section aria-label={t('customer.stories.title')} data-tour="stories">
            <ul className="flex gap-3 overflow-x-auto py-1">
                {categories.map((category, index) => {
                    const unviewed = category.stories.some(
                        ({ isViewed }) => !isViewed
                    )
                    const image = imageUrlOf(category.lightImageUrl)
                    return (
                        <li key={category.id}>
                            <button
                                aria-label={t('customer.stories.openCategory', {
                                    title: category.title,
                                })}
                                className="flex w-20 flex-col items-center gap-1 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring"
                                onClick={() => {
                                    setOpened(index)
                                }}
                                type="button">
                                <span
                                    className={`flex size-16 items-center justify-center overflow-hidden rounded-full bg-muted ring-2 ring-offset-2 ring-offset-background ${unviewed ? 'ring-ui-primary' : 'ring-border'}`}>
                                    {image ? (
                                        <img
                                            alt=""
                                            className="size-full object-cover"
                                            src={image}
                                        />
                                    ) : null}
                                </span>
                                <span className="w-full truncate text-center text-xs">
                                    {category.title}
                                </span>
                            </button>
                        </li>
                    )
                })}
            </ul>
            {opened === undefined ? null : (
                <StoryViewer
                    categories={categories}
                    onClose={() => {
                        setOpened(undefined)
                        void queryClient.invalidateQueries({
                            queryKey: storiesOptions().queryKey,
                        })
                    }}
                    startCategory={opened}
                />
            )}
        </section>
    )
}
