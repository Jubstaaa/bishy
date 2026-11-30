import { PageHeader } from '@bishy/dashboard'
import { ChevronRight } from '@untitledui/icons'
import { Link } from 'react-router'

import { t } from '@/copy'
import { useMenuEntries } from '@/menu/useMenuEntries'
import { PageTitle } from '@/shell/PageTitle'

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
                            className="flex items-center gap-4 rounded-2xl bg-ui-primary p-4 ring-1 ring-ui-secondary outline-none transition-colors hover:bg-primary_hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                            to={to}>
                            <span
                                aria-hidden="true"
                                className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-solid/10 text-fg-brand-primary">
                                <Icon className="size-5" />
                            </span>
                            <span className="flex flex-1 flex-col gap-0.5">
                                <span className="font-medium text-ui-primary">
                                    {label}
                                </span>
                                {description ? (
                                    <span className="text-sm text-tertiary">
                                        {description}
                                    </span>
                                ) : null}
                            </span>
                            <ChevronRight
                                aria-hidden="true"
                                className="size-5 text-fg-quaternary"
                            />
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
