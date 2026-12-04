import { getTranslator } from '@bishy/i18n'
import { Fragment, type ReactElement } from 'react'

import { Carousel } from '@/components/carousel/Carousel'

export interface Step {
    description: string
    icon: string
    title: string
}

const ACCENT_FROM = 2

export function StepsCarousel({
    slideClassName,
    spaceClassName,
    steps,
    stretch = false,
}: {
    slideClassName?: string
    spaceClassName?: string
    steps: readonly Step[]
    stretch?: boolean
}): ReactElement {
    const t = getTranslator()
    return (
        <Carousel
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
                    <span className="text-brand-secondary" key={index}>
                        {word}
                        {index < words.length - 1 ? ' ' : ''}
                    </span>
                )
            )}
        </h2>
    )
}
