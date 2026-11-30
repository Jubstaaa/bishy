import type { ReactNode } from 'react'

import { t } from '../copy'

export function WizardSteps({
    children,
    index,
    labels,
}: {
    children: ReactNode
    index: number
    labels: readonly string[]
}) {
    return (
        <div className="flex flex-col gap-6">
            <ol
                aria-label={t('dashboard.kit.wizard.label')}
                className="flex gap-2">
                {labels.map((label, position) => (
                    <li
                        aria-current={position === index ? 'step' : undefined}
                        className="flex-1 rounded-full bg-muted px-3 py-1 text-center text-xs font-medium text-muted-foreground aria-[current=step]:bg-primary aria-[current=step]:text-primary-foreground"
                        key={label}>
                        {label}
                    </li>
                ))}
            </ol>
            {children}
        </div>
    )
}
