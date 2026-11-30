import { PageHeader } from '@bishy/dashboard'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { useMenuEntries } from '@/menu/useMenuEntries'
import { PageTitle } from '@/shell/PageTitle'

const ICON_SIZE = 22

export function MenuPage() {
    const entries = useMenuEntries('menu')
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.menu.title')} />
            <PageHeader
                description={t('customer.menu.description')}
                title={t('customer.menu.title')}
            />
            <ul className="flex flex-col gap-2">
                {entries.map(({ description, icon: Icon, id, label, to }) => (
                    <li key={id}>
                        <Link
                            className="flex items-center gap-4 rounded-2xl bg-surface p-4 ring-1 ring-foreground/10 outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                            to={to}>
                            <span aria-hidden="true" className="text-primary">
                                <Icon size={ICON_SIZE} />
                            </span>
                            <span className="flex flex-1 flex-col gap-0.5">
                                <span className="font-medium">{label}</span>
                                {description ? (
                                    <span className="text-sm text-muted-foreground">
                                        {description}
                                    </span>
                                ) : null}
                            </span>
                            <ChevronRight
                                aria-hidden="true"
                                className="text-muted-foreground"
                                size={ICON_SIZE}
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
