import { customerProductGetProductPurchaseHistoriesOptions } from '@bishy/api'
import {
    formatDateTime,
    formatNumber,
    imageUrlOf,
    LinkButton,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { PageTitle } from '@/shell/PageTitle'

const PAGE_SIZE = 50

export function PurchaseHistoryPage() {
    const { data, isError, isPending, refetch } = useQuery(
        customerProductGetProductPurchaseHistoriesOptions({
            query: { PageSize: PAGE_SIZE },
        })
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.market.history.title')} />
            <LinkButton to="/market">{t('customer.market.back')}</LinkButton>
            <PageHeader title={t('customer.market.history.title')} />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-24 w-full" />
            ) : data.items.length === 0 ? (
                <StateMessage
                    empty={{
                        hint: t('customer.market.history.empty.hint'),
                        title: t('customer.market.history.empty.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : (
                <ul className="flex flex-col divide-y rounded-2xl ring-1 bg-ui-primary ring-ui-secondary">
                    {data.items.map(item => (
                        <li
                            className="flex items-center gap-3 p-3"
                            key={item.id}>
                            <PurchaseImage image={item.lightImageUrl} />
                            <div className="flex-1">
                                <p className="font-medium text-ui-primary">
                                    {item.name}
                                </p>
                                <p className="text-sm text-tertiary">
                                    {formatDateTime(item.purchaseDate)}
                                </p>
                            </div>
                            <p className="font-semibold text-ui-primary tabular-nums">
                                {formatNumber(item.purchaseAmount)}
                            </p>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    )
}

function PurchaseImage({ image }: { image: unknown }) {
    const url = imageUrlOf(image)
    return url ? (
        <img alt="" className="size-12 rounded-md object-contain" src={url} />
    ) : null
}
