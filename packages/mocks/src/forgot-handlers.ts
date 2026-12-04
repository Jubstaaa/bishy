import { http, type HttpHandler, HttpResponse } from 'msw'

import { brandProfile } from './brand-fixtures'
import { employeeProfile, OTP_CODE, WRONG_PIN } from './fixtures'
import { badRequest, type Path } from './helpers'

export const THROTTLED_PHONE = '+905559999999'
const KNOWN_USERNAMES = new Set([
    '+905551234567',
    brandProfile.email,
    employeeProfile.email,
])

const CODE_TOKEN = {
    expireDate: '2030-01-01T00:00:00Z',
    refreshTokenExpireDate: '2030-01-08T00:00:00Z',
    timezone: 'Europe/Istanbul',
    type: 5,
}

export function forgotHandlers(path: Path): HttpHandler[] {
    return [
        http.post(path('/Auth/ForgotPassword'), async ({ request }) => {
            const { username } = (await request.json()) as { username: string }
            if (username === THROTTLED_PHONE)
                return badRequest(
                    'Çok fazla deneme yaptın. Biraz bekleyip tekrar dene.'
                )
            if (!KNOWN_USERNAMES.has(username))
                return badRequest('Kullanıcı bulunamadı.')
            return HttpResponse.json(CODE_TOKEN)
        }),
        http.post(path('/Auth/ResendVerifyCode'), () =>
            HttpResponse.json(CODE_TOKEN)
        ),
        http.post(path('/Auth/ForgotPassword/Verify'), async ({ request }) => {
            const { otpCode } = (await request.json()) as { otpCode: string }
            return otpCode === OTP_CODE
                ? HttpResponse.json({ ...CODE_TOKEN, type: 6 })
                : badRequest('Doğrulama kodu hatalı.')
        }),
        http.put(path('/Auth/ResetPassword'), async ({ request }) => {
            const { password } = (await request.json()) as { password: string }
            return password === WRONG_PIN
                ? badRequest('Bu PIN kodu kullanılamaz.')
                : HttpResponse.json({})
        }),
    ]
}
