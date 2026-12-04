import {
    customerTransactionGetReceiptByIdOptions,
    customerTransactionGetTransactionByIdOptions,
} from '@bishy/api'
import {
    DescriptionList,
    formatAmount,
    formatDateTime,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { ArrowLeft, Printer } from '@untitledui/icons'
import { Link, useParams } from 'react-router'

import { t } from '@/copy'
import { TYPE_KEYS } from '@/pages/transactions/transactionTypes'
import { PageTitle } from '@/shell/PageTitle'
import { Section } from '@/shell/Section'

export function TransactionDetailPage() {
    const { id = '' } = useParams()
    const {
        data: transaction,
        isError,
        isPending,
        refetch,
    } = useQuery(customerTransactionGetTransactionByIdOptions({ path: { id } }))
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle
                title={transaction?.title ?? t('customer.transactions.title')}
            />
            <Link
                className="flex w-fit items-center gap-2 rounded text-sm font-medium text-brand-secondary outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring print:hidden"
                to="/transactions">
                <ArrowLeft aria-hidden="true" size={16} />
                {t('customer.transactions.detail.back')}
            </Link>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton aria-busy="true" className="h-56 w-full rounded-xl" />
            ) : (
                <>
                    <PageHeader title={transaction.title} />
                    <DescriptionList
                        items={[
                            {
                                label: t('customer.transactions.detail.amount'),
                                value: formatAmount(
                                    transaction.amount,
                                    transaction.currency
                                ),
                            },
                            {
                                label: t('customer.transactions.detail.fee'),
                                value: formatAmount(
                                    transaction.fee,
                                    transaction.currency
                                ),
                            },
                            {
                                label: t(
                                    'customer.transactions.detail.balance'
                                ),
                                value: formatAmount(
                                    transaction.balance,
                                    transaction.currency
                                ),
                            },
                            {
                                label: t('customer.transactions.detail.type'),
                                value: t(
                                    `customer.transactions.types.${TYPE_KEYS[transaction.type]}`
                                ),
                            },
                            {
                                label: t('customer.transactions.detail.date'),
                                value: formatDateTime(transaction.date),
                            },
                            {
                                label: t('customer.transactions.detail.number'),
                                value: transaction.number,
                            },
                            {
                                label: t(
                                    'customer.transactions.detail.description'
                                ),
                                value: transaction.description,
                            },
                        ]}
                    />
                    <Receipt id={id} />
                </>
            )}
        </div>
    )
}

function Receipt({ id }: { id: string }) {
    const { data, isError } = useQuery(
        customerTransactionGetReceiptByIdOptions({ path: { id } })
    )
    if (isError)
        return (
            <p role="status">
                {t('customer.transactions.receipt.unavailable')}
            </p>
        )
    if (!data)
        return <Skeleton aria-busy="true" className="h-32 w-full rounded-xl" />
    const party = (
        name: string,
        accountCode?: null | string,
        iban?: null | string
    ) => [name, accountCode, iban].filter(Boolean).join(' · ')
    return (
        <Section title={t('customer.transactions.receipt.title')}>
            <DescriptionList
                items={[
                    {
                        label: t('customer.transactions.receipt.sender'),
                        value: party(
                            data.senderName,
                            data.senderAccountCode,
                            data.senderIban
                        ),
                    },
                    {
                        label: t('customer.transactions.receipt.receiver'),
                        value: party(
                            data.receiverName,
                            data.receiverAccountCode,
                            data.receiverIban
                        ),
                    },
                ]}
            />
            <Button
                className="self-start print:hidden"
                onClick={() => {
                    window.print()
                }}
                type="button"
                variant="outline">
                <Printer data-icon="inline-start" />
                {t('customer.transactions.receipt.print')}
            </Button>
        </Section>
    )
}
