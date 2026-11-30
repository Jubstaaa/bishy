import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'

import type { StoreReview } from '@/lib/storeReviews'

import { CardSurface } from '@/components/CardSurface'
import { DragIcon } from '@/components/landing/DragIcon'
import { ReviewsStage } from '@/components/landing/ReviewsStage'
import { REVIEWS_TRAVEL } from '@/components/landing/reviewsTravel'

const CARD_PITCH = 424
const ROW_WIDTH = REVIEWS_TRAVEL + 1920

const SOURCE_ICON: Record<StoreReview['source'], string> = {
    appStore: 'icon-[logos--apple-app-store]',
    googlePlay: 'icon-[logos--google-play-icon]',
}

export function Reviews({
    reviews,
}: {
    reviews: readonly StoreReview[]
}): null | ReactElement {
    const t = getTranslator()
    if (reviews.length === 0) {
        return null
    }
    const middle = Math.ceil(reviews.length / 2)
    return (
        <section aria-labelledby="reviews">
            <ReviewsStage
                bottom={<ReviewLists reviews={reviews.slice(middle)} />}
                header={
                    <div className="flex flex-col items-center justify-center gap-5">
                        <DragIcon icon="icon-[ph--chats-duotone]" />
                        <h2
                            className="text-foreground relative block text-center text-4xl font-medium lg:text-5xl"
                            id="reviews">
                            {t('home.reviews.title')}
                        </h2>
                    </div>
                }
                top={<ReviewLists reviews={reviews.slice(0, middle)} />}
            />
        </section>
    )
}

function ReviewCard({ review }: { review: StoreReview }): ReactElement {
    const t = getTranslator()
    return (
        <li className="flex w-[400px] flex-none">
            <CardSurface cardClassName="gap-3 p-5">
                <div className="flex items-center justify-start gap-3">
                    <span
                        aria-label={t(`home.reviews.${review.source}`)}
                        className={`${SOURCE_ICON[review.source]} size-11 shrink-0`}
                        role="img"
                    />
                    <div className="flex h-full flex-col gap-1">
                        <h3 className="text-base font-medium">
                            {review.title || review.userName}
                        </h3>
                        <p className="text-default-600 text-sm">
                            {review.title ? review.userName : ''}
                        </p>
                    </div>
                </div>
                <p className="text-[15px] font-medium text-gray-700">
                    {review.text}
                </p>
            </CardSurface>
        </li>
    )
}

function ReviewLists({
    reviews,
}: {
    reviews: readonly StoreReview[]
}): ReactElement {
    const copies = Math.max(
        2,
        Math.ceil(ROW_WIDTH / (reviews.length * CARD_PITCH))
    )
    return (
        <>
            {Array.from({ length: copies }, (_, copy) => (
                <ul
                    aria-hidden={copy > 0 || undefined}
                    className="flex gap-6"
                    key={copy}>
                    {reviews.map(review => (
                        <ReviewCard key={review.id} review={review} />
                    ))}
                </ul>
            ))}
        </>
    )
}
