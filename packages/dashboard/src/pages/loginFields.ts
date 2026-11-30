import { z } from 'zod'

import type { InputMode } from '../form/fields'

import { t } from '../copy'

export interface LoginFields {
    otp: Omit<LoginField, 'autoComplete'> & { description: string }
    password: LoginField & { pin?: boolean }
    username: LoginField
}

interface LoginField {
    autoComplete?: string
    inputMode: InputMode
    label: string
    schema: z.ZodType<string, string>
}

const required = z.string().min(1, t('dashboard.login.required'))

export const EMPLOYEE_LOGIN_FIELDS: LoginFields = {
    otp: {
        description: t('dashboard.login.otpDescription'),
        inputMode: 'decimal',
        label: t('dashboard.login.otpCode'),
        schema: required,
    },
    password: {
        autoComplete: 'current-password',
        inputMode: 'text',
        label: t('dashboard.login.password'),
        schema: required,
    },
    username: {
        autoComplete: 'username',
        inputMode: 'email',
        label: t('dashboard.login.username'),
        schema: required,
    },
}
