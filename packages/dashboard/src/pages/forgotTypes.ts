import type { z } from 'zod'

import type { InputMode } from '../form/fields'

export interface ForgotApi {
    request: (username: string) => Promise<unknown>
    resend: () => Promise<unknown>
    reset: (secret: string) => Promise<unknown>
    verify: (otpCode: string) => Promise<unknown>
}

export interface ForgotUsernameField {
    autoComplete?: string
    codeDescription: string
    inputMode: InputMode
    label: string
    schema: z.ZodType<string, string>
}

export type SecretKind = 'password' | 'pin'
