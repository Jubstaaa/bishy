import { DescriptionList, formatAmount, PendingButton } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { type ReactNode, useRef, useState } from 'react'

import type { FlowReview, MoneyFlowCopy } from '@/money/types'

import { t } from '@/copy'

export function ReviewStep({
    children,
    copy,
    onBack,
    onConfirm,
    review,
}: {
    children?: ReactNode
    copy: Pick<MoneyFlowCopy, 'confirm' | 'recipient'>
    onBack: () => void
    onConfirm: () => Promise<void>
    review: FlowReview
}) {
    const [isPending, setPending] = useState(false)
    const inFlight = useRef(false)
    const confirm = async () => {
        if (inFlight.current) return
        inFlight.current = true
        setPending(true)
        try {
            await onConfirm()
        } finally {
            inFlight.current = false
            setPending(false)
        }
    }
    const money = (value: number) => formatAmount(value, review.currency)
    return (
        <div className="flex flex-col gap-4">
            <DescriptionList
                items={[
                    { label: copy.recipient, value: review.label },
                    {
                        label: t('customer.money.review.amount'),
                        value: money(review.amount),
                    },
                    {
                        label: t('customer.money.review.fee'),
                        value: money(review.fee),
                    },
                    {
                        label: t('customer.money.review.total'),
                        value: money(review.total),
                    },
                    ...(review.description
                        ? [
                              {
                                  label: t('customer.money.review.note'),
                                  value: review.description,
                              },
                          ]
                        : []),
                ]}
            />
            {children}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
                <Button
                    disabled={isPending}
                    onClick={onBack}
                    size="lg"
                    type="button"
                    variant="outline">
                    {t('customer.money.review.cancel')}
                </Button>
                <PendingButton
                    isPending={isPending}
                    onClick={() => {
                        void confirm()
                    }}
                    size="lg"
                    type="button">
                    {copy.confirm}
                </PendingButton>
            </div>
        </div>
    )
}
