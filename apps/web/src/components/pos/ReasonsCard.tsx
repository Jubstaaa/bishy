import type { ReactElement, ReactNode } from 'react'

import { SoftCard } from '@/components/pos/SoftCard'

export function ReasonsCard({
    items,
    title,
}: {
    items: readonly { description: string; title: string }[]
    title: ReactNode
}): ReactElement {
    return (
        <SoftCard cardClassName="" className="h-auto w-full">
            <div className="flex h-full w-full flex-col justify-between gap-3">
                <h2 className="text-2xl leading-tight font-semibold tracking-tight lg:text-[30px]">
                    {title}
                </h2>
                <ul className="flex list-inside list-disc flex-col gap-4">
                    {items.map(item => (
                        <li className="list-item" key={item.title}>
                            <span className="font-bold">{item.title}</span>
                            {'  '}→{'  '}
                            {item.description}
                        </li>
                    ))}
                </ul>
            </div>
        </SoftCard>
    )
}
