import { z } from 'zod'

import type { ForgotUsernameField } from './forgot-types'

import { t } from '../copy'

export const STAFF_USERNAME_FIELD: ForgotUsernameField = {
    autoComplete: 'username',
    codeDescription: t('dashboard.login.otpDescription'),
    inputMode: 'email',
    label: t('dashboard.login.username'),
    schema: z.email(t('dashboard.forgot.emailFormat')),
}
