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
                        className="flex-1 rounded-full bg-ui-secondary px-3 py-1 text-center text-xs font-medium text-tertiary aria-[current=step]:bg-brand-solid aria-[current=step]:text-white"
                        key={label}>
                        {label}
                    </li>
                ))}
            </ol>
            {children}
        </div>
    )
}
