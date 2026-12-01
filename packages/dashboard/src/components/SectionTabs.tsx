import type { ReactNode } from 'react'

import { Tabs } from '@bishy/ui/kit'

export interface TabSection {
    content: ReactNode
    id: string
    label: string
}

export function SectionTabs({ sections }: { sections: TabSection[] }) {
    const [first] = sections
    return (
        <Tabs defaultSelectedKey={first?.id}>
            <Tabs.List aria-label={first?.label} type="button-brand">
                {sections.map(({ id, label }) => (
                    <Tabs.Item id={id} key={id}>
                        {label}
                    </Tabs.Item>
                ))}
            </Tabs.List>
            {sections.map(({ content, id }) => (
                <Tabs.Panel className="mt-4" id={id} key={id}>
                    {content}
                </Tabs.Panel>
            ))}
        </Tabs>
    )
}
