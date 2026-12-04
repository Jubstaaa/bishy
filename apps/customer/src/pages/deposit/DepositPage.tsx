import { PageHeader } from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { Bank, CreditCard01 } from '@untitledui/icons'
import { Link } from 'react-router'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

const OPTIONS = [
    {
        description: t('customer.deposit.hub.transfer.description'),
        icon: Bank,
        title: t('customer.deposit.hub.transfer.title'),
        to: '/deposit/transfer',
    },
    {
        description: t('customer.deposit.hub.card.description'),
        icon: CreditCard01,
        title: t('customer.deposit.hub.card.title'),
        to: '/deposit/card',
    },
]

export function DepositPage() {
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.deposit.title')} />
            <PageHeader title={t('customer.deposit.title')} />
            <ul className="grid gap-3 sm:grid-cols-2">
                {OPTIONS.map(({ description, icon: Icon, title, to }) => (
                    <li key={to}>
                        <Link className="block h-full" to={to}>
                            <Card className="h-full gap-2">
                                <CardContent>
                                    <Icon
                                        aria-hidden="true"
                                        className="size-6 text-fg-brand-primary"
                                    />
                                    <p className="font-medium text-ui-primary">
                                        {title}
                                    </p>
                                    <p className="text-sm text-tertiary">
                                        {description}
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    )
}
