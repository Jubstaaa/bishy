import { type LoginFields, LoginPage } from '@bishy/dashboard'
import { parsePhoneNumberFromString } from 'libphonenumber-js'
import { useNavigate } from 'react-router'
import { z } from 'zod'

import type { Services } from '@/services'

import { t } from '@/copy'

const PHONE_REGION = 'TR'

const phone = z
    .string()
    .transform(value => {
        const parsed = parsePhoneNumberFromString(value, PHONE_REGION)
        return parsed?.isValid() ? parsed.number : ''
    })
    .pipe(z.string().min(1, t('customer.login.invalidPhone')))

const code = z.string().regex(/^\d{6}$/, t('customer.login.invalidCode'))
const pin = z.string().regex(/^\d{6}$/, t('dashboard.pin.format'))

const fields: LoginFields = {
    otp: {
        description: t('customer.login.codeDescription'),
        inputMode: 'numeric',
        label: t('customer.login.code'),
        schema: code,
    },
    password: {
        autoComplete: 'current-password',
        inputMode: 'numeric',
        label: t('customer.login.pin'),
        schema: pin,
    },
    username: {
        autoComplete: 'tel',
        inputMode: 'tel',
        label: t('customer.login.phone'),
        schema: phone,
    },
}

export function CustomerLogin({
    services: { queryClient, session },
}: {
    services: Services
}) {
    const navigate = useNavigate()
    return (
        <LoginPage
            appName={t('customer.appName')}
            completeLogin={async values => {
                await session.completeLogin(values)
                queryClient.clear()
                await navigate('/', { replace: true })
            }}
            description={t('customer.login.description')}
            fields={fields}
            startLogin={session.startLogin}
            title={t('customer.login.title')}
        />
    )
}
