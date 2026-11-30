import { FORGOT_PATH, type LoginFields, LoginPage } from '@bishy/dashboard'
import { otpSchema, phoneSchema, pinSchema } from '@bishy/dashboard/kit'
import { useNavigate } from 'react-router'

import { t } from '@/copy'
import { useServices } from '@/services'
import { SignUpNote } from '@/shell/SignUpNote'
import { rememberUnauthorizedAttempts } from '@/shell/unauthorizedAttempts'

const fields: LoginFields = {
    otp: {
        description: t('customer.login.codeDescription'),
        inputMode: 'numeric',
        label: t('customer.login.code'),
        schema: otpSchema,
    },
    password: {
        autoComplete: 'current-password',
        inputMode: 'numeric',
        label: t('customer.login.pin'),
        pin: true,
        schema: pinSchema,
    },
    username: {
        autoComplete: 'tel',
        inputMode: 'tel',
        label: t('customer.login.phone'),
        schema: phoneSchema,
    },
}

export function CustomerLogin() {
    const { queryClient, session } = useServices()
    const navigate = useNavigate()
    return (
        <LoginPage
            appName={t('customer.appName')}
            completeLogin={async values => {
                const { unauthorizedAttempts } =
                    await session.completeLogin(values)
                queryClient.clear()
                rememberUnauthorizedAttempts(queryClient, unauthorizedAttempts)
                await navigate('/', { replace: true })
            }}
            description={t('customer.login.description')}
            fields={fields}
            footer={<SignUpNote />}
            forgot={{
                label: t('dashboard.forgot.link.pin'),
                to: FORGOT_PATH,
            }}
            startLogin={session.startLogin}
            title={t('customer.login.title')}
        />
    )
}
