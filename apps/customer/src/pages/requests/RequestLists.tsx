import type { ReactNode } from 'react'

import {
    customerTransferRequestCancelTransferRequestMutation,
    customerTransferRequestDenyTransferRequestMutation,
    customerTransferRequestGetIncomingTransferRequestsOptions,
    customerTransferRequestGetTransferRequestsCustomerTransferRequestsOptions,
} from '@bishy/api'
import {
    ConfirmDialog,
    LinkButton,
    notify,
    StateMessage,
} from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import {
    type QueryClient,
    useMutation,
    useQuery,
    useQueryClient,
    type UseQueryResult,
} from '@tanstack/react-query'

import { t } from '@/copy'
import { RequestRow } from '@/pages/requests/RequestRow'
import { Section } from '@/shell/Section'

interface Page {
    items: RequestItem[]
}

type RequestItem = Parameters<typeof RequestRow>[0]['request'] & {
    id: string
}

export function IncomingRequests() {
    const queryClient = useQueryClient()
    const deny = useMutation({
        ...customerTransferRequestDenyTransferRequestMutation(),
        ...refreshAfter(queryClient, t('customer.requests.denied')),
    })
    return (
        <RequestSection
            actions={request => (
                <>
                    <LinkButton
                        to={`/requests/${request.id}/approve`}
                        variant="default">
                        {t('customer.requests.pay')}
                    </LinkButton>
                    <ConfirmDialog
                        confirmLabel={t('customer.requests.deny')}
                        description={t('customer.requests.denyDescription')}
                        onConfirm={() => {
                            deny.mutate({
                                body: { canResendRequest: true },
                                path: { id: request.id },
                            })
                        }}
                        title={t('customer.requests.denyTitle')}>
                        <Button variant="outline">
                            {t('customer.requests.deny')}
                        </Button>
                    </ConfirmDialog>
                </>
            )}
            emptyText={t('customer.requests.empty.incoming')}
            query={useQuery(
                customerTransferRequestGetIncomingTransferRequestsOptions()
            )}
            title={t('customer.requests.incoming')}
        />
    )
}

export function SentRequests() {
    const queryClient = useQueryClient()
    const cancel = useMutation({
        ...customerTransferRequestCancelTransferRequestMutation(),
        ...refreshAfter(queryClient, t('customer.requests.cancelled')),
    })
    return (
        <RequestSection
            actions={request => (
                <Button
                    disabled={cancel.isPending}
                    onClick={() => {
                        cancel.mutate({ path: { id: request.id } })
                    }}
                    variant="outline">
                    {t('customer.requests.cancel')}
                </Button>
            )}
            emptyText={t('customer.requests.empty.sent')}
            query={useQuery(
                customerTransferRequestGetTransferRequestsCustomerTransferRequestsOptions()
            )}
            title={t('customer.requests.sent')}
        />
    )
}

function refreshAfter(queryClient: QueryClient, success: string) {
    return {
        onError: (error: Error) => {
            notify({ message: error.message, type: 'error' })
        },
        onSuccess: async () => {
            notify({ message: success, type: 'success' })
            await queryClient.invalidateQueries()
        },
    }
}

function RequestSection({
    actions,
    emptyText,
    query: { data, isError, isPending, refetch },
    title,
}: {
    actions: (request: RequestItem) => ReactNode
    emptyText: string
    query: UseQueryResult<Page, unknown>
    title: string
}) {
    return (
        <Section title={title}>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : isPending ? (
                <Skeleton
                    aria-busy="true"
                    className="h-20 w-full rounded-2xl"
                />
            ) : data.items.length === 0 ? (
                <p className="text-muted-foreground">{emptyText}</p>
            ) : (
                <ul className="flex flex-col gap-3">
                    {data.items.map(request => (
                        <li key={request.id}>
                            <RequestRow
                                actions={actions(request)}
                                request={request}
                            />
                        </li>
                    ))}
                </ul>
            )}
        </Section>
    )
}
