import { FORGOT_PATH, type LoginFields, LoginPage } from '@bishy/dashboard'
import { otpSchema, phoneSchema, pinSchema } from '@bishy/dashboard/kit'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

import { t } from '@/copy'
import { useServices } from '@/services'
import { rememberUnauthorizedAttempts } from '@/shell/unauthorizedAttempts'
import { UnblockSimDialog } from '@/shell/UnblockSimDialog'

const LOCKED_STATUS = 423

function isLocked(error: unknown): boolean {
    return (
        typeof error === 'object' &&
        error !== null &&
        'status' in error &&
        error.status === LOCKED_STATUS
    )
}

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
    const [lockedPhone, setLockedPhone] = useState<string>()
    return (
        <>
            <LoginPage
                appName={t('customer.appName')}
                completeLogin={async values => {
                    const { unauthorizedAttempts } =
                        await session.completeLogin(values)
                    queryClient.clear()
                    rememberUnauthorizedAttempts(
                        queryClient,
                        unauthorizedAttempts
                    )
                    await navigate('/', { replace: true })
                }}
                description={t('customer.login.description')}
                fields={fields}
                forgot={{
                    label: t('dashboard.forgot.link.pin'),
                    to: FORGOT_PATH,
                }}
                startLogin={async credentials => {
                    try {
                        return await session.startLogin(credentials)
                    } catch (error) {
                        if (isLocked(error))
                            setLockedPhone(credentials.username)
                        throw error
                    }
                }}
                title={t('customer.login.title')}
            />
            <nav
                aria-label={t('customer.register.link')}
                className="fixed inset-x-0 bottom-6 flex justify-center">
                <Link
                    className="rounded text-sm font-medium text-primary outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    to="/register">
                    {t('customer.register.link')}
                </Link>
            </nav>
            {lockedPhone ? (
                <UnblockSimDialog
                    onClose={() => {
                        setLockedPhone(undefined)
                    }}
                    phone={lockedPhone}
                />
            ) : null}
        </>
    )
}
