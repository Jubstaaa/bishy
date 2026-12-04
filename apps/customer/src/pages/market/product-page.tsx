import {
    customerProductBuyProductMutation,
    customerProductGetProductByIdOptions,
} from '@bishy/api'
import {
    ConfirmDialog,
    formatNumber,
    imageUrlOf,
    LinkButton,
    notify,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useParams } from 'react-router'

import { t } from '@/copy'
import { usePointAccount } from '@/points'
import { PageTitle } from '@/shell/page-title'

const PREFERRED_LANGUAGE = 'tr'

export function ProductPage() {
    const { id = '' } = useParams()
    const queryClient = useQueryClient()
    const product = useQuery(
        customerProductGetProductByIdOptions({ path: { id } })
    )
    const { pointAccount } = usePointAccount()
    const buy = useMutation({
        ...customerProductBuyProductMutation(),
        onError: error => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: () => queryClient.invalidateQueries(),
    })
    if (product.isError)
        return (
            <StateMessage
                empty={{
                    hint: '',
                    title: t('customer.market.notFound'),
                }}
                isError
                onRetry={() => {
                    void product.refetch()
                }}
            />
        )
    if (!product.data)
        return <Skeleton aria-busy="true" className="h-64 w-full" />
    const { amount, localizations } = product.data
    const localization =
        localizations.find(item => item.languageCode === PREFERRED_LANGUAGE) ??
        localizations[0]
    const balance = pointAccount?.balance ?? 0
    const image = imageUrlOf(localization?.lightImageUrl)
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle
                title={localization?.name ?? t('customer.market.title')}
            />
            <LinkButton to="/market">{t('customer.market.back')}</LinkButton>
            <PageHeader
                description={localization?.description}
                title={localization?.name ?? t('customer.market.title')}
            />
            {image ? (
                <img
                    alt=""
                    className="aspect-video w-full rounded-xl object-contain"
                    src={image}
                />
            ) : null}
            <div className="flex flex-col gap-2">
                <progress
                    aria-label={t('customer.market.progress', {
                        points: formatNumber(balance),
                        price: formatNumber(amount),
                    })}
                    className="h-2 w-full accent-brand-600"
                    max={amount}
                    value={Math.min(balance, amount)}
                />
                <p className="text-sm text-muted-foreground tabular-nums">
                    {t('customer.market.progress', {
                        points: formatNumber(balance),
                        price: formatNumber(amount),
                    })}
                </p>
            </div>
            <PurchaseSection
                amount={amount}
                balance={balance}
                isPending={buy.isPending}
                isSuccess={buy.isSuccess}
                onBuy={() => {
                    buy.mutate({ body: { productId: id } })
                }}
            />
        </div>
    )
}

function PurchaseSection({
    amount,
    balance,
    isPending,
    isSuccess,
    onBuy,
}: {
    amount: number
    balance: number
    isPending: boolean
    isSuccess: boolean
    onBuy: () => void
}) {
    return (
        <>
            {isSuccess ? (
                <div className="flex flex-col gap-3" role="status">
                    <p className="text-lg font-semibold text-foreground">
                        {t('customer.market.success.title')}
                    </p>
                    <div className="flex gap-2">
                        <LinkButton to="/" variant="default">
                            {t('customer.market.success.home')}
                        </LinkButton>
                        <LinkButton to="/market">
                            {t('customer.market.success.market')}
                        </LinkButton>
                    </div>
                </div>
            ) : (
                <ConfirmDialog
                    confirmLabel={t('customer.market.buy')}
                    description={t('customer.market.confirm.description', {
                        amount: formatNumber(amount),
                    })}
                    onConfirm={() => {
                        onBuy()
                    }}
                    title={t('customer.market.confirm.title')}
                    variant="default">
                    <Button
                        disabled={balance < amount || isPending}
                        size="lg"
                        type="button">
                        {t('customer.market.buy')}
                    </Button>
                </ConfirmDialog>
            )}
            {balance < amount && !isSuccess ? (
                <p className="text-sm text-muted-foreground">
                    {t('customer.market.notEnoughPoints')}
                </p>
            ) : null}
        </>
    )
}
