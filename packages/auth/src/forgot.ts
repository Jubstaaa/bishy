import {
    authForgotPassword,
    authForgotPasswordVerify,
    authResendVerifyCode,
    authResetPassword,
} from '@bishy/api/shell'

import { getDeviceId } from './device-id'

const WEB_PLATFORM = 1
const skipResponseValidation = { responseValidator: () => Promise.resolve() }

export interface ForgotApi {
    forgotPassword: (username: string) => Promise<void>
    resendVerifyCode: () => Promise<void>
    resetPassword: (password: string) => Promise<void>
    verifyForgotPassword: (otpCode: string) => Promise<void>
}

export function createForgotApi(userTypeId: number): ForgotApi {
    return {
        forgotPassword: async username => {
            await authForgotPassword({
                body: { username },
                headers: {
                    'Device-Id': getDeviceId(),
                    'Platform-Type': WEB_PLATFORM,
                    'User-Type': userTypeId,
                },
                ...skipResponseValidation,
            })
        },
        resendVerifyCode: async () => {
            await authResendVerifyCode({
                headers: { 'Device-Id': getDeviceId() },
                ...skipResponseValidation,
            })
        },
        resetPassword: async password => {
            await authResetPassword({
                body: { password, passwordVerify: password },
                headers: { 'Device-Id': getDeviceId() },
                ...skipResponseValidation,
            })
        },
        verifyForgotPassword: async otpCode => {
            await authForgotPasswordVerify({
                body: { otpCode },
                headers: { 'Device-Id': getDeviceId() },
                ...skipResponseValidation,
            })
        },
    }
}
