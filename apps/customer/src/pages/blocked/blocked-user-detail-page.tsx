import {
    customerCustomerBlockDeleteBlockActionsMutation,
    customerCustomerBlockDeleteBlockedCustomerMutation,
    customerCustomerBlockGetBlocksCustomerCustomerBlocksByIdOptions,
} from '@bishy/api'
import {
    ConfirmDialog,
    LinkButton,
    notify,
    PageHeader,
    StateMessage,
} from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { Skeleton } from '@bishy/ui/components/skeleton'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router'

import { t } from '@/copy'
import { PageTitle } from '@/shell/page-title'

export function BlockedUserDetailPage() {
    const { id = '' } = useParams()
    const navigate = useNavigate()
    const queryClient = useQueryClient()
    const { data, isError, refetch } = useQuery(
        customerCustomerBlockGetBlocksCustomerCustomerBlocksByIdOptions({
            path: { id },
        })
    )
    const done = {
        onError: (error: Error) => {
            notify({ message: apiErrorMessage(error), type: 'error' })
        },
        onSuccess: async () => {
            notify({
                message: t('customer.blocked.unblocked'),
                type: 'success',
            })
            await queryClient.invalidateQueries()
            await navigate('/blocked')
        },
    }
    const unblockAction = useMutation({
        ...customerCustomerBlockDeleteBlockActionsMutation(),
        ...done,
    })
    const unblockPerson = useMutation({
        ...customerCustomerBlockDeleteBlockedCustomerMutation(),
        ...done,
    })
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.blocked.detail')} />
            <div>
                <LinkButton to="/blocked">
                    {t('customer.money.back')}
                </LinkButton>
            </div>
            {isError ? (
                <StateMessage
                    isError
                    onRetry={() => {
                        void refetch()
                    }}
                />
            ) : data ? (
                <>
                    <PageHeader
                        description={data.blockActionTitle}
                        title={`${data.name} ${data.surname}`}
                    />
                    <div className="flex flex-wrap gap-2">
                        <ConfirmDialog
                            confirmLabel={t('customer.blocked.unblock')}
                            description={t(
                                'customer.blocked.unblockDescription'
                            )}
                            onConfirm={() => {
                                unblockAction.mutate({
                                    body: [data.blockActionId],
                                })
                            }}
                            title={t('customer.blocked.unblock')}>
                            <Button type="button" variant="outline">
                                {t('customer.blocked.unblockAction', {
                                    action: data.blockActionTitle,
                                })}
                            </Button>
                        </ConfirmDialog>
                        <ConfirmDialog
                            confirmLabel={t('customer.blocked.unblock')}
                            description={t(
                                'customer.blocked.unblockDescription'
                            )}
                            onConfirm={() => {
                                unblockPerson.mutate({
                                    path: { blockedCustomerId: id },
                                })
                            }}
                            title={t('customer.blocked.unblock')}>
                            <Button type="button" variant="outline">
                                {t('customer.blocked.unblockPerson')}
                            </Button>
                        </ConfirmDialog>
                    </div>
                </>
            ) : (
                <Skeleton
                    aria-busy="true"
                    className="h-16 w-full rounded-2xl"
                />
            )}
        </div>
    )
}
