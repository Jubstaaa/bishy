import {
    customerUserChangeEmailMutation,
    customerUserChangeEmailVerifyMutation,
} from '@bishy/api'
import { TextFormField } from '@bishy/dashboard'
import {
    useMutation,
    useQueryClient,
    useSuspenseQuery,
} from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { z } from 'zod'

import { t } from '@/copy'
import { ChangeContactWizard } from '@/pages/account/change-contact-wizard'
import { SingleValueForm } from '@/pages/account/single-value-form'
import { profileQuery } from '@/profile-query'

const schema = z.object({
    value: z.email(t('customer.changeEmail.invalid')),
})

export function ChangeEmailPage() {
    const { data: profile } = useSuspenseQuery(profileQuery())
    const queryClient = useQueryClient()
    const navigate = useNavigate()
    const change = useMutation({
        ...customerUserChangeEmailMutation(),
        meta: { silent: true },
    })
    const verify = useMutation({
        ...customerUserChangeEmailVerifyMutation(),
        meta: { silent: true },
    })
    return (
        <ChangeContactWizard
            onDone={() => {
                void navigate('/profile')
            }}
            onVerify={async (token, code) => {
                await verify.mutateAsync({ body: { otpCode: code, token } })
                await queryClient.invalidateQueries(profileQuery())
            }}
            otpDescription={email =>
                t('customer.changeEmail.otpDescription', { email })
            }
            renderValueStep={submit => (
                <SingleValueForm
                    onSubmit={submit}
                    renderField={control => (
                        <TextFormField
                            autoComplete="email"
                            control={control}
                            inputMode="email"
                            label={t('customer.changeEmail.new')}
                            name="value"
                        />
                    )}
                    schema={schema}
                    submitLabel={t('customer.contactChange.send')}
                />
            )}
            start={value =>
                change.mutateAsync({
                    body: { currentEmail: profile.email, newEmail: value },
                })
            }
            success={t('customer.changeEmail.success')}
            title={t('customer.changeEmail.title')}
            warning={t('customer.changeEmail.warning')}
        />
    )
}
