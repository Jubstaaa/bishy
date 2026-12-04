import type { CustomerGetProductsForCustomerViewModel } from '@bishy/api'

import { customerProductGetProductsOptions } from '@bishy/api'
import {
    formatNumber,
    imageUrlOf,
    LinkButton,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Card, CardContent } from '@bishy/ui/components/card'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router'

import { t } from '@/copy'
import { usePointAccount } from '@/points'
import { PageTitle } from '@/shell/page-title'

const PAGE_SIZE = 50

export function MarketPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerProductGetProductsOptions({ query: { PageSize: PAGE_SIZE } })
    )
    const { pointAccount } = usePointAccount()
    return (
        <div className="flex flex-col gap-6">
            <PageTitle title={t('customer.market.title')} />
            <PageHeader
                actions={
                    <LinkButton to="/market/history" variant="outline">
                        {t('customer.market.history.link')}
                    </LinkButton>
                }
                description={t('customer.market.description')}
                title={t('customer.market.title')}
            />
            {pointAccount ? (
                <p className="font-semibold text-foreground tabular-nums">
                    {t('customer.market.points', {
                        points: formatNumber(pointAccount.balance),
                    })}
                </p>
            ) : null}
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-40 w-full rounded-xl" />
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.market.empty.hint'),
                        title: t('customer.market.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {data.items.map(product => (
                        <li key={product.id}>
                            <ProductCard product={product} />
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function ProductCard({
    product,
}: {
    product: CustomerGetProductsForCustomerViewModel
}) {
    const image = imageUrlOf(product.lightImageUrl)
    return (
        <Card className="relative h-full gap-3">
            <CardContent>
                {image ? (
                    <img
                        alt=""
                        className="aspect-video w-full rounded-lg object-contain"
                        src={image}
                    />
                ) : null}
                <h2 className="text-lg font-semibold">
                    <Link
                        className="rounded text-foreground outline-ring after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-2"
                        to={`/market/${product.id}`}>
                        {product.name}
                    </Link>
                </h2>
                <p className="text-sm text-muted-foreground">
                    {product.description}
                </p>
                <p className="mt-auto font-semibold text-primary tabular-nums">
                    {formatNumber(product.amount)}
                </p>
            </CardContent>
        </Card>
    )
}
