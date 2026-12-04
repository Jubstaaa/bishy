import { PageHeader } from '@bishy/dashboard'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { useMenuEntries } from '@/menu/use-menu-entries'
import { PageTitle } from '@/shell/page-title'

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
                            className="flex items-center gap-4 rounded-2xl bg-card p-4 ring-1 ring-border outline-none transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                            to={to}>
                            <span
                                aria-hidden="true"
                                className="grid size-10 shrink-0 place-items-center rounded-full bg-primary/10 text-brand">
                                <Icon className="size-5" />
                            </span>
                            <span className="flex flex-1 flex-col gap-0.5">
                                <span className="font-medium text-foreground">
                                    {label}
                                </span>
                                {description ? (
                                    <span className="text-sm text-muted-foreground">
                                        {description}
                                    </span>
                                ) : null}
                            </span>
                            <ChevronRight
                                aria-hidden="true"
                                className="size-5 text-muted-foreground"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
