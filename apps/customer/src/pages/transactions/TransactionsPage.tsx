import {
    type CustomerGetTransactionsForCustomerViewModel,
    customerTransactionGetTransactionsOptions,
} from '@bishy/api'
import {
    DataList,
    type FilterOption,
    PageHeader,
    StateMessage,
    useQueryTable,
} from '@bishy/dashboard'
import { Label } from '@bishy/ui/components/label'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { createColumnHelper } from '@tanstack/react-table'
import { useId, useMemo, useState } from 'react'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import { resolveDateRange } from '@/pages/transactions/dateRange'
import { TransactionRow } from '@/pages/transactions/TransactionRow'
import {
    isTransferDirection,
    TRANSFER_DIRECTIONS,
    typeOptionsFor,
} from '@/pages/transactions/transactionTypes'
import { PageTitle } from '@/shell/PageTitle'

type Transaction = CustomerGetTransactionsForCustomerViewModel

const column = createColumnHelper<Transaction>()

const DIRECTION_OPTIONS: FilterOption[] = [
    { label: t('customer.transactions.direction.incoming'), value: '+' },
    { label: t('customer.transactions.direction.outgoing'), value: '-' },
]

export function TransactionsPage() {
    const { created, defaultAccount, isError, isPending, refetch } =
        useAccounts()
    const [chosenId, setChosenId] = useState<string>()
    const account = created.find(({ id }) => id === chosenId) ?? defaultAccount
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.transactions.title')} />
            <PageHeader
                description={t('customer.transactions.description')}
                title={t('customer.transactions.title')}
            />
            {isError || (!isPending && !account) ? (
                <StateMessage
                    isError={isError}
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending || !account ? (
                <Skeleton aria-busy="true" className="h-64 rounded-2xl" />
            ) : (
                <>
                    {created.length > 1 ? (
                        <AccountSelect
                            accounts={created}
                            onChange={setChosenId}
                            value={account.id}
                        />
                    ) : null}
                    <TransactionList
                        accountId={account.id}
                        currencyType={account.currency.type}
                        key={account.id}
                    />
                </>
            )}
        </div>
    )
}

function AccountSelect({
    accounts,
    onChange,
    value,
}: {
    accounts: { id: string; title: string }[]
    onChange: (id: string) => void
    value: string
}) {
    const id = useId()
    return (
        <div className="flex flex-col gap-1.5">
            <Label htmlFor={id}>
                {t('customer.transactions.filters.account')}
            </Label>
            <select
                className="h-9 rounded-md border border-input bg-transparent px-3 text-sm"
                id={id}
                onChange={event => {
                    onChange(event.target.value)
                }}
                value={value}>
                {accounts.map(account => (
                    <option key={account.id} value={account.id}>
                        {account.title}
                    </option>
                ))}
            </select>
        </div>
    )
}

function buildColumns(currencyType: number) {
    const typeOptions: FilterOption[] = typeOptionsFor(currencyType).map(
        ({ key, value }) => ({
            label: t(`customer.transactions.types.${key}`),
            value,
        })
    )
    return [
        column.display({
            id: 'search',
            meta: {
                filter: {
                    kind: 'text',
                    label: t('customer.transactions.filters.search'),
                },
            },
        }),
        column.display({
            id: 'type',
            meta: {
                filter: {
                    kind: 'select',
                    label: t('customer.transactions.filters.type'),
                    options: typeOptions,
                },
            },
        }),
        column.display({
            id: 'sign',
            meta: {
                filter: {
                    kind: 'select',
                    label: t('customer.transactions.filters.direction'),
                    options: DIRECTION_OPTIONS,
                },
            },
        }),
        column.display({
            id: 'startDate',
            meta: {
                filter: {
                    kind: 'date',
                    label: t('customer.transactions.filters.startDate'),
                },
            },
        }),
        column.display({
            id: 'endDate',
            meta: {
                filter: {
                    kind: 'date',
                    label: t('customer.transactions.filters.endDate'),
                },
            },
        }),
    ]
}

function endOfDay(date: string): string {
    return new Date(`${date}T23:59:59.999`).toISOString()
}

function rangeBounds(
    filters: { id: string; value: unknown }[]
): [string | undefined, string | undefined] {
    const found = Object.fromEntries(
        filters.map(({ id, value }) => [id, value])
    )
    return [stringFilter(found, 'startDate'), stringFilter(found, 'endDate')]
}

function startOfDay(date: string): string {
    return new Date(`${date}T00:00:00`).toISOString()
}

function stringFilter(filters: Record<string, unknown>, id: string) {
    const value = filters[id]
    return typeof value === 'string' ? value : undefined
}

function transactionFilters(filters: Record<string, unknown>) {
    const { endDate, error, startDate } = resolveDateRange(
        stringFilter(filters, 'startDate'),
        stringFilter(filters, 'endDate')
    )
    return {
        ...(typeof filters.search === 'string'
            ? { SearchQuery: filters.search }
            : {}),
        ...(typeof filters.sign === 'string' ? { Sign: filters.sign } : {}),
        ...typeFilter(filters.type),
        ...(error || !startDate ? {} : { StartDate: startOfDay(startDate) }),
        ...(error || !endDate ? {} : { EndDate: endOfDay(endDate) }),
    }
}

function TransactionList({
    accountId,
    currencyType,
}: {
    accountId: string
    currencyType: number
}) {
    const columns = useMemo(() => buildColumns(currencyType), [currencyType])
    const table = useQueryTable({
        columns,
        createQuery: ({ filters, pageIndex, pageSize }) =>
            customerTransactionGetTransactionsOptions({
                query: {
                    AccountId: accountId,
                    PageIndex: pageIndex,
                    PageSize: pageSize,
                    ...transactionFilters(filters),
                },
            }),
    })
    const rangeError = resolveDateRange(
        ...rangeBounds(table.table.getState().columnFilters)
    ).error
    return (
        <>
            {rangeError ? (
                <p role="alert">
                    {t(`customer.transactions.rangeErrors.${rangeError}`)}
                </p>
            ) : null}
            <DataList
                {...table}
                label={t('customer.transactions.title')}
                renderItem={transaction => (
                    <TransactionRow transaction={transaction} />
                )}
            />
        </>
    )
}

function typeFilter(type: unknown) {
    if (isTransferDirection(type))
        return {
            Sign: TRANSFER_DIRECTIONS[type].sign,
            TransactionType: TRANSFER_DIRECTIONS[type].type,
        }
    return typeof type === 'number'
        ? { TransactionType: type as Transaction['type'] }
        : {}
}
