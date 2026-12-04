import { t } from '@/copy'
import { EntryTiles } from '@/menu/entry-tiles'
import { useMenuEntries } from '@/menu/use-menu-entries'
import { Section } from '@/shell/section'

export function QuickActions() {
    const entries = useMenuEntries('home')
    return (
        <Section title={t('customer.home.quickActions')}>
            <EntryTiles entries={entries} />
        </Section>
    )
}
