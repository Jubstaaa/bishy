import type { CustomerGetStoryCategoriesForCustomerViewModel } from '@bishy/api'

import { customerStoryUpdateStoryAsViewedMutation } from '@bishy/api'
import { imageUrlOf, LinkButton } from '@bishy/dashboard'
import { ButtonUtility, Dialog, Modal, ModalOverlay } from '@bishy/ui/kit'
import { useMutation } from '@tanstack/react-query'
import { ChevronLeft, ChevronRight } from '@untitledui/icons'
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
        <ModalOverlay
            isDismissable
            isOpen
            onOpenChange={open => {
                if (!open) onClose()
            }}>
            <Modal className="max-w-sm">
                <Dialog aria-label={category.title}>
                    <StoryPanel
                        category={category}
                        itemIndex={itemIndex}
                        next={next}
                        previous={previous}
                        story={story}
                    />
                </Dialog>
            </Modal>
        </ModalOverlay>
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
                    className="aspect-[9/16] w-full rounded-lg bg-ui-secondary object-cover"
                    src={image}
                />
            ) : null}
            {story.description ? (
                <p className="text-sm text-ui-primary">{story.description}</p>
            ) : null}
            {story.type === WHEEL_STORY_TYPE ? (
                <LinkButton to="/wheel" variant="default">
                    {t('customer.stories.wheelButton')}
                </LinkButton>
            ) : null}
        </>
    )
}

function StoryPanel({
    category,
    itemIndex,
    next,
    previous,
    story,
}: {
    category: Category
    itemIndex: number
    next: () => void
    previous: () => void
    story: Story
}) {
    return (
        <div
            className="flex flex-col gap-3 p-4"
            onKeyDown={event => {
                if (event.key === 'ArrowRight') next()
                if (event.key === 'ArrowLeft') previous()
            }}
            role="presentation">
            <h2 className="text-lg font-semibold text-ui-primary">
                {category.title}
            </h2>
            <p className="sr-only">
                {t('customer.stories.progress', {
                    current: String(itemIndex + 1),
                    total: String(category.stories.length),
                })}
            </p>
            <div aria-hidden="true" className="flex gap-1">
                {category.stories.map((item, index) => (
                    <span
                        className={`h-1 flex-1 rounded-full ${index < itemIndex ? 'bg-brand-solid' : index === itemIndex ? 'bg-brand-solid/70' : 'bg-tertiary'}`}
                        key={item.id}
                    />
                ))}
            </div>
            <StoryBody onEnded={next} story={story} />
            <div className="flex justify-between">
                <ButtonUtility
                    icon={ChevronLeft}
                    onClick={previous}
                    tooltip={t('customer.stories.previous')}
                />
                <ButtonUtility
                    icon={ChevronRight}
                    onClick={next}
                    tooltip={t('customer.stories.next')}
                />
            </div>
        </div>
    )
}
