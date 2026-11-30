import { t } from '@/copy'
import { EntryTiles } from '@/menu/EntryTiles'
import { useMenuEntries } from '@/menu/useMenuEntries'
import { Section } from '@/shell/Section'

export function QuickActions() {
    const entries = useMenuEntries('home')
    return (
        <Section title={t('customer.home.quickActions')}>
            <EntryTiles entries={entries} />
        </Section>
    )
}
