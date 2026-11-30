import type { ReactNode } from 'react'

import { Card } from '@bishy/ui/kit'

export interface DescriptionItem {
    label: string
    value: ReactNode
}

export function DescriptionList({ items }: { items: DescriptionItem[] }) {
    return (
        <Card>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {items.map(({ label, value }) => (
                    <div className="flex flex-col gap-1" key={label}>
                        <dt className="text-sm text-tertiary">{label}</dt>
                        <dd className="font-medium break-words text-ui-primary">
                            {value}
                        </dd>
                    </div>
                ))}
            </dl>
        </Card>
    )
}
