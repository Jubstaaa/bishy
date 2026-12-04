import type { ReactNode } from 'react'

import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@bishy/ui/components/tabs'

export interface TabSection {
    content: ReactNode
    id: string
    label: string
}

export function SectionTabs({ sections }: { sections: TabSection[] }) {
    const [first] = sections
    return (
        <Tabs defaultValue={first?.id}>
            <TabsList aria-label={first?.label}>
                {sections.map(({ id, label }) => (
                    <TabsTrigger key={id} value={id}>
                        {label}
                    </TabsTrigger>
                ))}
            </TabsList>
            {sections.map(({ content, id }) => (
                <TabsContent className="mt-4" key={id} value={id}>
                    {content}
                </TabsContent>
            ))}
        </Tabs>
    )
}
