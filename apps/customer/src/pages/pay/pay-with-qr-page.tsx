import { customerTransferPaymentWithQrMutation } from '@bishy/api'
import { StatusAlert } from '@bishy/dashboard'
import {
    ConfirmDialog,
    LinkButton,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'

import { useCards } from '@/cards'
import { t } from '@/copy'
import { QrScanner } from '@/friends/qr-scanner'
import { PageTitle } from '@/shell/page-title'

const MIN_QR_LENGTH = 15

export function PayWithQrPage() {
    const queryClient = useQueryClient()
    const cards = useCards()
    const pay = useMutation({
        ...customerTransferPaymentWithQrMutation(),
        meta: { silent: true },
    })
    const [code, setCode] = useState<null | string>(null)
    return (
        <div className="flex max-w-xl flex-col gap-6">
            <PageTitle title={t('customer.qr.pay.title')} />
            <PageHeader title={t('customer.qr.pay.title')} />
            {cards.isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void cards.refetch()
                    }}
                />
            ) : cards.isPending ? (
                <Skeleton
                    aria-busy="true"
                    className="h-64 w-full rounded-2xl"
                />
            ) : !cards.data.items.some(card => card.isVirtual) ? (
                <StateMessage
                    empty={{
                        hint: t('customer.qr.pay.noVirtualCard.description'),
                        title: t('customer.qr.pay.noVirtualCard.title'),
                    }}
                    isError={false}
                    onRetry={() => undefined}
                />
            ) : pay.isSuccess ? (
                <StatusAlert tone="success">
                    {t('customer.qr.pay.success')}
                </StatusAlert>
            ) : code ? (
                <div className="flex flex-col gap-4">
                    <StatusAlert>{t('customer.qr.pay.scanned')}</StatusAlert>
                    {pay.isError ? (
                        <StatusAlert tone="error">
                            {apiErrorMessage(pay.error)}
                        </StatusAlert>
                    ) : null}
                    <div className="flex gap-2">
                        <ConfirmDialog
                            confirmLabel={t('customer.qr.pay.confirm')}
                            description={t(
                                'customer.qr.pay.confirmDescription'
                            )}
                            onConfirm={() => {
                                pay.mutate(
                                    { query: { qrCode: code } },
                                    {
                                        onSuccess: () => {
                                            void queryClient.invalidateQueries()
                                        },
                                    }
                                )
                            }}
                            title={t('customer.qr.pay.confirmTitle')}>
                            <Button
                                disabled={pay.isPending}
                                size="lg"
                                type="button">
                                {t('customer.qr.pay.confirm')}
                            </Button>
                        </ConfirmDialog>
                        <Button
                            onClick={() => {
                                pay.reset()
                                setCode(null)
                            }}
                            size="lg"
                            type="button"
                            variant="outline">
                            {t('customer.qr.pay.retry')}
                        </Button>
                    </div>
                </div>
            ) : (
                <>
                    <p className="text-sm text-muted-foreground">
                        {t('customer.qr.scannerTip')}
                    </p>
                    <QrScanner
                        onDetect={value => {
                            if (value.length >= MIN_QR_LENGTH) setCode(value)
                        }}
                    />
                </>
            )}
            {pay.isSuccess ? (
                <LinkButton to="/">{t('customer.money.done.home')}</LinkButton>
            ) : null}
        </div>
    )
}
