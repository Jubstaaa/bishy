import {
    type CustomerEmailVerificationViewModel,
    customerVerificationEmailVerificationCustomerVerificationsEmailMutation,
    customerVerificationEmailVerificationVerifyCustomerVerificationsEmailCompleteMutation,
} from '@bishy/api'
import { PageHeader, PendingButton } from '@bishy/dashboard'
import { apiErrorMessage, OtpStep } from '@bishy/dashboard/kit'
import { Alert, AlertDescription } from '@bishy/ui/components/alert'
import {
    useMutation,
    useQueryClient,
    useSuspenseQuery,
} from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '@/copy'
import { profileQuery } from '@/profileQuery'
import { PageTitle } from '@/shell/PageTitle'

export function VerifyEmailPage() {
    const { data: profile } = useSuspenseQuery(profileQuery())
    const queryClient = useQueryClient()
    const send = useMutation({
        ...customerVerificationEmailVerificationCustomerVerificationsEmailMutation(),
        meta: { silent: true },
    })
    const complete = useMutation({
        ...customerVerificationEmailVerificationVerifyCustomerVerificationsEmailCompleteMutation(),
        meta: { silent: true },
    })
    const [challenge, setChallenge] =
        useState<CustomerEmailVerificationViewModel>()
    const [done, setDone] = useState(false)
    const [error, setError] = useState<string>()
    const sendCode = async () => {
        setError(undefined)
        try {
            setChallenge(await send.mutateAsync({}))
        } catch (failure) {
            setError(apiErrorMessage(failure))
        }
    }
    return (
        <div className="flex max-w-md flex-col gap-6">
            <PageTitle title={t('customer.verifyEmail.title')} />
            <PageHeader
                description={t('customer.verifyEmail.description')}
                title={t('customer.verifyEmail.title')}
            />
            {done || profile.isEmailVerified ? (
                <Alert>
                    <AlertDescription>
                        {t('customer.verifyEmail.success')}
                    </AlertDescription>
                </Alert>
            ) : challenge ? (
                <OtpStep
                    description={t('customer.verifyEmail.otpDescription', {
                        email: profile.email,
                    })}
                    expireDate={challenge.expireDate}
                    onResend={async () => {
                        setChallenge(await send.mutateAsync({}))
                    }}
                    onVerify={async code => {
                        await complete.mutateAsync({
                            body: { otpCode: code, token: challenge.token },
                        })
                        setDone(true)
                        await queryClient.invalidateQueries(profileQuery())
                    }}
                />
            ) : (
                <div className="flex flex-col gap-4">
                    <p className="text-sm text-muted-foreground">
                        {t('customer.verifyEmail.sendDescription', {
                            email: profile.email,
                        })}
                    </p>
                    {error ? (
                        <Alert variant="destructive">
                            <AlertDescription>{error}</AlertDescription>
                        </Alert>
                    ) : null}
                    <PendingButton
                        className="self-start"
                        isPending={send.isPending}
                        onClick={() => {
                            void sendCode()
                        }}>
                        {t('customer.verifyEmail.send')}
                    </PendingButton>
                </div>
            )}
        </div>
    )
}
