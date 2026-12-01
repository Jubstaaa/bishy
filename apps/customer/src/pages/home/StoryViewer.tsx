import type { CustomerGetStoryCategoriesForCustomerViewModel } from '@bishy/api'

import { customerStoryUpdateStoryAsViewedMutation } from '@bishy/api'
import { imageUrlOf, LinkButton } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle,
} from '@bishy/ui/components/dialog'
import { useMutation } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect, useEffectEvent, useState } from 'react'

import { t } from '@/copy'
import { prefersReducedMotion } from '@/motion'

const STORY_MS = 5000
const WHEEL_STORY_TYPE = 3

type Category = CustomerGetStoryCategoriesForCustomerViewModel
type Story = Category['stories'][number]

export function StoryViewer({
    categories,
    onClose,
    startCategory,
}: {
    categories: Category[]
    onClose: () => void
    startCategory: number
}) {
    const [categoryIndex, setCategoryIndex] = useState(startCategory)
    const [itemIndex, setItemIndex] = useState(0)
    const markViewed = useMutation(customerStoryUpdateStoryAsViewedMutation())
    const category = categories[categoryIndex]
    const story = category?.stories[itemIndex]
    const storyId = story?.id
    const isVideo = Boolean(story?.videoUrl)

    const next = () => {
        if (category && itemIndex < category.stories.length - 1)
            setItemIndex(itemIndex + 1)
        else if (categoryIndex < categories.length - 1) {
            setCategoryIndex(categoryIndex + 1)
            setItemIndex(0)
        } else onClose()
    }
    const advanceOnTimer = useEffectEvent(next)
    const previous = () => {
        if (itemIndex > 0) setItemIndex(itemIndex - 1)
        else if (categoryIndex > 0) {
            setCategoryIndex(categoryIndex - 1)
            setItemIndex(
                Math.max(
                    0,
                    (categories[categoryIndex - 1]?.stories.length ?? 1) - 1
                )
            )
        }
    }

    const reportViewed = useEffectEvent((id: string) => {
        markViewed.mutate({ path: { id } })
    })

    useEffect(() => {
        if (storyId) reportViewed(storyId)
    }, [storyId])

    useEffect(() => {
        if (isVideo || prefersReducedMotion()) return undefined
        const timer = setTimeout(advanceOnTimer, STORY_MS)
        return () => {
            clearTimeout(timer)
        }
    }, [categoryIndex, itemIndex, isVideo])

    if (!category || !story) return null
    return (
        <Dialog
            onOpenChange={open => {
                if (!open) onClose()
            }}
            open>
            <DialogContent
                className="max-w-sm gap-3"
                onKeyDown={event => {
                    if (event.key === 'ArrowRight') next()
                    if (event.key === 'ArrowLeft') previous()
                }}>
                <DialogTitle>{category.title}</DialogTitle>
                <DialogDescription className="sr-only">
                    {t('customer.stories.progress', {
                        current: String(itemIndex + 1),
                        total: String(category.stories.length),
                    })}
                </DialogDescription>
                <div aria-hidden="true" className="flex gap-1">
                    {category.stories.map((item, index) => (
                        <span
                            className={`h-1 flex-1 rounded-full ${index < itemIndex ? 'bg-primary' : index === itemIndex ? 'bg-primary/70' : 'bg-muted'}`}
                            key={item.id}
                        />
                    ))}
                </div>
                <StoryBody onEnded={next} story={story} />
                <div className="flex justify-between">
                    <Button
                        aria-label={t('customer.stories.previous')}
                        onClick={previous}
                        size="icon"
                        variant="outline">
                        <ChevronLeft />
                    </Button>
                    <Button
                        aria-label={t('customer.stories.next')}
                        onClick={next}
                        size="icon"
                        variant="outline">
                        <ChevronRight />
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}

function StoryBody({ onEnded, story }: { onEnded: () => void; story: Story }) {
    const image = imageUrlOf(story.imageUrl)
    return (
        <>
            {story.videoUrl ? (
                <video
                    autoPlay
                    className="aspect-[9/16] w-full rounded-lg bg-black object-contain"
                    controls
                    muted
                    onEnded={onEnded}
                    src={story.videoUrl}
                />
            ) : image ? (
                <img
                    alt={story.description ?? ''}
                    className="aspect-[9/16] w-full rounded-lg bg-muted object-cover"
                    src={image}
                />
            ) : null}
            {story.description ? (
                <p className="text-sm">{story.description}</p>
            ) : null}
            {story.type === WHEEL_STORY_TYPE ? (
                <LinkButton to="/wheel" variant="default">
                    {t('customer.stories.wheelButton')}
                </LinkButton>
            ) : null}
        </>
    )
}
