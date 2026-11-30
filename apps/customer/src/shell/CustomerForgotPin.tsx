import { forgotApiOf, ForgotPasswordPage } from '@bishy/dashboard'
import { phoneSchema } from '@bishy/dashboard/kit'

import { t } from '@/copy'
import { useServices } from '@/services'

const USERNAME_FIELD = {
    autoComplete: 'tel',
    codeDescription: t('customer.login.codeDescription'),
    inputMode: 'tel',
    label: t('customer.login.phone'),
    schema: phoneSchema,
} as const

export function CustomerForgotPin() {
    const { session } = useServices()
    return (
        <ForgotPasswordPage
            api={forgotApiOf(session)}
            appName={t('customer.appName')}
            kind="pin"
            username={USERNAME_FIELD}
        />
    )
}
