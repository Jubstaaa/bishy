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
import { Skeleton } from '@bishy/ui/components/skeleton'
import { createColumnHelper } from '@tanstack/react-table'

import { useAccounts } from '@/accounts'
import { t } from '@/copy'
import { TransactionRow } from '@/pages/transactions/TransactionRow'
import { TYPE_KEYS } from '@/pages/transactions/transactionTypes'
import { PageTitle } from '@/shell/PageTitle'

type Transaction = CustomerGetTransactionsForCustomerViewModel

const column = createColumnHelper<Transaction>()

const TYPE_OPTIONS: FilterOption[] = TYPE_KEYS.map((key, value) => ({
    label: t(`customer.transactions.types.${key}`),
    value,
}))

const DIRECTION_OPTIONS: FilterOption[] = [
    { label: t('customer.transactions.direction.incoming'), value: '+' },
    { label: t('customer.transactions.direction.outgoing'), value: '-' },
]

const columns = [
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
                options: TYPE_OPTIONS,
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

export function TransactionsPage() {
    const { defaultAccount, isError, isPending, refetch } = useAccounts()
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.transactions.title')} />
            <PageHeader
                description={t('customer.transactions.description')}
                title={t('customer.transactions.title')}
            />
            {isError || (!isPending && !defaultAccount) ? (
                <StateMessage
                    isError={isError}
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending || !defaultAccount ? (
                <Skeleton aria-busy="true" className="h-64 rounded-2xl" />
            ) : (
                <TransactionList accountId={defaultAccount.id} />
            )}
        </div>
    )
}

function endOfDay(date: string): string {
    return new Date(`${date}T23:59:59.999`).toISOString()
}

function startOfDay(date: string): string {
    return new Date(`${date}T00:00:00`).toISOString()
}

function transactionFilters(filters: Record<string, unknown>) {
    return {
        ...(typeof filters.search === 'string'
            ? { SearchQuery: filters.search }
            : {}),
        ...(typeof filters.type === 'number'
            ? { TransactionType: filters.type as Transaction['type'] }
            : {}),
        ...(typeof filters.sign === 'string' ? { Sign: filters.sign } : {}),
        ...(typeof filters.startDate === 'string'
            ? { StartDate: startOfDay(filters.startDate) }
            : {}),
        ...(typeof filters.endDate === 'string'
            ? { EndDate: endOfDay(filters.endDate) }
            : {}),
    }
}

function TransactionList({ accountId }: { accountId: string }) {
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
    return (
        <DataList
            {...table}
            label={t('customer.transactions.title')}
            renderItem={transaction => (
                <TransactionRow transaction={transaction} />
            )}
        />
    )
}
