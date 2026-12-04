import { PageHeader } from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { CreditCard, Landmark } from 'lucide-react'
import { Link } from 'react-router'

import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

const OPTIONS = [
    {
        description: t('customer.deposit.hub.transfer.description'),
        icon: Landmark,
        title: t('customer.deposit.hub.transfer.title'),
        to: '/deposit/transfer',
    },
    {
        description: t('customer.deposit.hub.card.description'),
        icon: CreditCard,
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
                                        className="size-6 text-brand"
                                    />
                                    <p className="font-medium text-foreground">
                                        {title}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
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
