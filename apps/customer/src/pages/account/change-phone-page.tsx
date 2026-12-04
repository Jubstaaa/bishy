import {
    customerUserChangePhoneNumberMutation,
    customerUserChangePhoneNumberVerifyMutation,
} from '@bishy/api'
import { useSignOut } from '@bishy/dashboard'
import { PhoneField, phoneSchema } from '@bishy/dashboard/kit'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useMutation } from '@tanstack/react-query'
import { z } from 'zod'

import { t } from '@/copy'
import { ChangeContactWizard } from '@/pages/account/change-contact-wizard'
import { SingleValueForm } from '@/pages/account/single-value-form'
import { profileQuery } from '@/profile-query'
import { useServices } from '@/services'

const DIAL_CODE = '+90'
const schema = z.object({ value: phoneSchema })

export function ChangePhonePage() {
    const { data: profile } = useSuspenseQuery(profileQuery())
    const signOut = useSignOut(useServices())
    const change = useMutation({
        ...customerUserChangePhoneNumberMutation(),
        meta: { silent: true },
    })
    const verify = useMutation({
        ...customerUserChangePhoneNumberVerifyMutation(),
        meta: { silent: true },
    })
    return (
        <ChangeContactWizard
            onDone={signOut}
            onVerify={(token, code) =>
                verify.mutateAsync({ body: { otpCode: code, token } })
            }
            otpDescription={phone =>
                t('customer.changePhone.otpDescription', { phone })
            }
            renderValueStep={submit => (
                <SingleValueForm
                    onSubmit={submit}
                    renderField={control => (
                        <PhoneField
                            control={control}
                            label={t('customer.changePhone.new')}
                            name="value"
                        />
                    )}
                    schema={schema}
                    submitLabel={t('customer.contactChange.send')}
                />
            )}
            start={value =>
                change.mutateAsync({
                    body: {
                        currentPhoneNumber: profile.phone,
                        newDialCode: DIAL_CODE,
                        newPhoneNumber: value.slice(DIAL_CODE.length),
                    },
                })
            }
            success={t('customer.changePhone.success')}
            title={t('customer.changePhone.title')}
            warning={t('customer.changePhone.warning')}
        />
    )
}
