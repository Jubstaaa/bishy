import { Fragment, type ReactElement } from 'react'

import { SURFACE_CARD } from '@/components/layout/surfaces'

export interface Step {
    description: string
    icon: string
    title: string
}

const ACCENT_FROM = 2
const COLUMNS = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const

export function StepCards({
    columns,
    steps,
}: {
    columns: keyof typeof COLUMNS
    steps: readonly Step[]
}): ReactElement {
    return (
        <ul
            className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${COLUMNS[columns]}`}>
            {steps.map(step => (
                <li className={`${SURFACE_CARD} gap-6 p-7`} key={step.title}>
                    <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                        <span aria-hidden className={`${step.icon} size-7`} />
                    </span>
                    <div className="flex flex-col gap-3">
                        <Title text={step.title} />
                        <p className="leading-relaxed text-muted-foreground">
                            {step.description}
                        </p>
                    </div>
                </li>
            ))}
        </ul>
    )
}

function Title({ text }: { text: string }): ReactElement {
    const words = text.split(' ')
    return (
        <h2 className="text-2xl leading-tight font-semibold tracking-tight">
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
