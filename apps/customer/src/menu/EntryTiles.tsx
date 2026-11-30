import { Link } from 'react-router'

import type { MenuEntry } from '@/menu/types'

export function EntryTiles({ entries }: { entries: MenuEntry[] }) {
    return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {entries.map(({ icon: Icon, id, label, to }) => (
                <li key={id}>
                    <Link
                        className="flex min-h-24 flex-col items-center justify-center gap-2 rounded-2xl bg-ui-primary p-3 text-center text-sm font-medium text-ui-primary shadow-xs ring-1 ring-ui-secondary outline-focus-ring transition-colors hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2"
                        to={to}>
                        <span
                            aria-hidden="true"
                            className="grid size-10 place-items-center rounded-full bg-brand-solid/10 text-fg-brand-primary">
                            <Icon className="size-5" />
                        </span>
                        {label}
                    </Link>
                </li>
            ))}
        </ul>
    )
}
