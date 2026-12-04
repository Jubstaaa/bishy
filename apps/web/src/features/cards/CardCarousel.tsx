'use client'

import type { ReactElement } from 'react'

import { getTranslator } from '@bishy/i18n'
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import Image from 'next/image'

import type { CardType } from '@/lib/apiTypes'

const AUTOPLAY = { delay: 3000, playOnInit: true, stopOnInteraction: false }
const BUTTON =
    'text-ui-primary flex size-10 shrink-0 items-center justify-center rounded-full shadow-[inset_0_0_0_0.2rem_var(--color-border-secondary)] lg:size-14'

export function CardCarousel({
    cardTypes,
}: {
    cardTypes: readonly CardType[]
}): ReactElement {
    const t = getTranslator()
    const [viewport, api] = useEmblaCarousel({ loop: true }, [
        Autoplay(AUTOPLAY),
    ])
    const move = (step: 'scrollNext' | 'scrollPrev'): void => {
        api?.[step]()
        api?.plugins().autoplay.reset()
    }
    return (
        <div className="flex w-full items-center gap-2">
            <button
                aria-label={t('common.previous')}
                className={BUTTON}
                onClick={() => {
                    move('scrollPrev')
                }}
                type="button">
                <span
                    aria-hidden
                    className="icon-[fa6-solid--chevron-left] size-[35%]"
                />
            </button>
            <div className="m-auto overflow-hidden">
                <div className="overflow-hidden p-1" ref={viewport}>
                    <ul className="-ml-4 flex touch-pan-y backface-hidden min-[750px]:-ml-[1.6rem] min-[1200px]:-ml-[60px]">
                        {cardTypes.map(cardType => (
                            <li
                                className="min-w-0 flex-[0_0_100%] pl-4 min-[750px]:flex-[0_0_50%] min-[750px]:pl-[1.6rem] min-[1200px]:flex-[0_0_33.3333%] min-[1200px]:pl-[60px]"
                                key={cardType.id}>
                                <div className="mt-8 flex flex-col items-center space-y-4 perspective-[1000px]">
                                    <Image
                                        alt={cardType.name}
                                        className="mx-auto h-auto w-1/2 -rotate-y-30 rotate-x-12 rounded-xl object-cover shadow-lg transition-all duration-700 hover:rotate-x-0 hover:rotate-y-0"
                                        height={320}
                                        sizes="(min-width: 1200px) 17vw, (min-width: 750px) 25vw, 50vw"
                                        src={cardType.imageUrl.large ?? ''}
                                        width={500}
                                    />
                                    <h2 className="text-xl font-semibold">
                                        {cardType.name}
                                    </h2>
                                    <p className="text-tertiary max-w-md text-center">
                                        {cardType.description}
                                    </p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
            <button
                aria-label={t('common.next')}
                className={BUTTON}
                onClick={() => {
                    move('scrollNext')
                }}
                type="button">
                <span
                    aria-hidden
                    className="icon-[fa6-solid--chevron-right] size-[35%]"
                />
            </button>
        </div>
    )
}
