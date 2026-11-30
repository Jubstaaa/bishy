import type { SessionServices } from '../app/services'

import { forgotApiOf } from './forgotApi'
import { STAFF_USERNAME_FIELD } from './forgotFields'
import { ForgotPasswordPage } from './ForgotPasswordPage'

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
