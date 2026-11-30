import type { CookieSession } from '@bishy/auth'

import type { ForgotApi } from './forgotTypes'

export const forgotApiOf = (session: CookieSession): ForgotApi => ({
    request: session.forgotPassword,
    resend: session.resendVerifyCode,
    reset: session.resetPassword,
    verify: session.verifyForgotPassword,
})
