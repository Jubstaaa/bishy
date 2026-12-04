import type { SessionServices } from '../app/services'

import { forgotApiOf } from './forgot-api'
import { STAFF_USERNAME_FIELD } from './forgot-fields'
import { ForgotPasswordPage } from './forgot-password-page'

export function StaffForgotPage({
    appName,
    services,
}: {
    appName: string
    services: SessionServices
}) {
    return (
        <ForgotPasswordPage
            api={forgotApiOf(services.session)}
            appName={appName}
            kind="password"
            username={STAFF_USERNAME_FIELD}
        />
    )
}
