import type { ReactElement } from 'react'

import { SECTION_TITLE } from '@/components/layout/surfaces'

export interface Step {
    description: string
    icon: ReactElement
    title: string
}

const COLUMNS = { 3: 'lg:grid-cols-3', 4: 'lg:grid-cols-4' } as const

export function StepRail({
    heading,
    id,
    steps,
}: {
    heading: string
    id: string
    steps: readonly Step[]
}): ReactElement {
    return (
        <section
            aria-labelledby={id}
            className="container mx-auto px-4 md:px-8">
            <h2 className={`${SECTION_TITLE} mb-14 text-center`} id={id}>
                {heading}
            </h2>
            <div className="relative">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-[12%] top-7 hidden h-px bg-gradient-to-r from-transparent via-glow/50 to-transparent lg:block"
                />
                <ol
                    className={`relative grid grid-cols-1 gap-10 sm:grid-cols-2 lg:gap-6 ${COLUMNS[steps.length === 3 ? 3 : 4]}`}>
                    {steps.map((step, index) => (
                        <li
                            className="group relative flex flex-col items-center gap-5 text-center"
                            key={step.title}>
                            <span className="relative flex size-14 items-center justify-center rounded-2xl border border-glow/30 bg-background text-glow shadow-[0_0_40px_-8px] shadow-brand transition-transform duration-500 group-hover:-translate-y-1">
                                {step.icon}
                                <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-primary font-mono text-[11px] font-semibold text-primary-foreground">
                                    {index + 1}
                                </span>
                            </span>
                            <h3 className="text-xl font-semibold tracking-tight text-balance">
                                {step.title}
                            </h3>
                            <p className="max-w-xs leading-relaxed text-muted-foreground">
                                {step.description}
                            </p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
