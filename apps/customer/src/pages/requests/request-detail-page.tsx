import { customerTransferRequestGetTransferRequestsCustomerTransferRequestsByIdOptions } from '@bishy/api'
import { LinkButton, PageHeader, StateMessage } from '@bishy/dashboard'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router'

import { t } from '@/copy'
import { DenyRequestButton } from '@/pages/requests/deny-request-button'
import { RequestRow } from '@/pages/requests/request-row'
import { PageTitle } from '@/shell/page-title'

export function RequestDetailPage() {
    const { id = '' } = useParams()
    const navigate = useNavigate()
    const { data, isError, refetch } = useQuery(
        customerTransferRequestGetTransferRequestsCustomerTransferRequestsByIdOptions(
            { path: { id } }
        )
    )
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.requests.detail.title')} />
            <PageHeader title={t('customer.requests.detail.title')} />
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : data ? (
                <RequestRow
                    actions={
                        <>
                            <LinkButton
                                to={`/requests/${id}/approve`}
                                variant="default">
                                {t('customer.requests.pay')}
                            </LinkButton>
                            <DenyRequestButton
                                id={id}
                                onDenied={() => {
                                    void navigate('/requests')
                                }}
                            />
                        </>
                    }
                    request={data}
                />
            ) : (
                <Skeleton
                    aria-busy="true"
                    className="h-20 w-full rounded-2xl"
                />
            )}
        </div>
    )
}
