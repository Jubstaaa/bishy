import type { ReactNode } from 'react'

import { Card } from '@heroui/react'

export interface DescriptionItem {
    label: string
    value: ReactNode
}

export function DescriptionList({ items }: { items: DescriptionItem[] }) {
    return (
        <Card>
            <Card.Content>
                <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                    {items.map(({ label, value }) => (
                        <div className="flex flex-col gap-1" key={label}>
                            <dt className="text-sm text-muted">{label}</dt>
                            <dd className="font-medium">{value}</dd>
                        </div>
                    ))}
                </dl>
            </Card.Content>
        </Card>
    )
}
