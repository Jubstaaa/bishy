import type { EmployeeGetFeedbackByIdViewModel } from '@bishy/api'

import { ConfirmDialog, LinkButton } from '@bishy/dashboard'
import { Button } from '@bishy/ui/components/button'
import { CanAccess, useUpdate } from '@refinedev/core'

import { t } from '@/copy'

export function FeedbackReplyActions({
    feedback,
}: {
    feedback: EmployeeGetFeedbackByIdViewModel
}) {
    const { mutate: update } = useUpdate()
    return (
        <>
            <CanAccess action="create" resource="customerSms">
                <LinkButton
                    to={`/customers/show/${feedback.customerId}/sms/create`}>
                    {t('backoffice.feedbacks.show.sendSms')}
                </LinkButton>
            </CanAccess>
            <CanAccess action="edit" resource="feedbacks">
                <ConfirmDialog
                    confirmLabel={t(
                        'backoffice.feedbacks.show.defaultResponseConfirmLabel'
                    )}
                    description={t(
                        'backoffice.feedbacks.show.defaultResponseConfirmDescription'
                    )}
                    onConfirm={() => {
                        update({
                            id: feedback.id,
                            resource: 'feedbacks',
                            values: { response: null },
                        })
                    }}
                    title={t(
                        'backoffice.feedbacks.show.defaultResponseConfirmTitle'
                    )}
                    variant="default">
                    <Button type="button" variant="outline">
                        {t('backoffice.feedbacks.show.sendDefaultResponse')}
                    </Button>
                </ConfirmDialog>
            </CanAccess>
        </>
    )
}
