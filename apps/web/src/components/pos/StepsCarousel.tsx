import { getTranslator } from '@bishy/i18n'
import { Fragment, type ReactElement } from 'react'

import { Carousel } from '@/components/Carousel'

export interface Step {
    description: string
    icon: string
    title: string
}

const ACCENT_FROM = 2

export function StepsCarousel({
    breakpoints,
    slideClassName,
    slidesPerView,
    spaceBetween,
    spaceClassName,
    steps,
    stretch = false,
}: {
    breakpoints?: Parameters<typeof Carousel>[0]['breakpoints']
    slideClassName?: string
    slidesPerView?: number
    spaceBetween?: number
    spaceClassName?: string
    steps: readonly Step[]
    stretch?: boolean
}): ReactElement {
    const t = getTranslator()
    return (
        <Carousel
            breakpoints={breakpoints}
            nextLabel={t('common.next')}
            previousLabel={t('common.previous')}
            slideClassName={slideClassName}
            slides={steps.map(step => (
                <div
                    className={`flex flex-col gap-3 ${stretch ? 'h-full' : ''}`}
                    key={step.title}>
                    <span aria-hidden className={`${step.icon} size-12`} />
                    <div
                        className={`flex flex-col gap-3 ${stretch ? 'h-full justify-between' : ''}`}>
                        <Title text={step.title} />
                        <p className="text-[17px] leading-tight tracking-tight">
                            {step.description}
                        </p>
                    </div>
                </div>
            ))}
            slidesPerView={slidesPerView}
            spaceBetween={spaceBetween}
            spaceClassName={spaceClassName}
        />
    )
}

function Title({ text }: { text: string }): ReactElement {
    const words = text.split(' ')
    return (
        <h2 className="text-2xl leading-tight font-bold">
            {words.map((word, index) =>
                index < ACCENT_FROM ? (
                    <Fragment key={index}>
                        {word}
                        {index === ACCENT_FROM - 1 &&
                        words.length > ACCENT_FROM ? (
                            <br />
                        ) : (
                            ' '
                        )}
                    </Fragment>
                ) : (
                    <span className="text-accent" key={index}>
                        {word}
                        {index < words.length - 1 ? ' ' : ''}
                    </span>
                )
            )}
        </h2>
    )
}
