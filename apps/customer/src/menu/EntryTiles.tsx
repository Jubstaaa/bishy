import { Link } from 'react-router'

import type { MenuEntry } from '@/menu/types'

const ICON_SIZE = 22

export function EntryTiles({ entries }: { entries: MenuEntry[] }) {
    return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {entries.map(({ icon: Icon, id, label, to }) => (
                <li key={id}>
                    <Link
                        className="flex min-h-20 flex-col items-center justify-center gap-2 rounded-2xl bg-surface p-3 text-sm font-medium ring-1 ring-foreground/10 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                        to={to}>
                        <span aria-hidden="true" className="text-primary">
                            <Icon size={ICON_SIZE} />
                        </span>
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
