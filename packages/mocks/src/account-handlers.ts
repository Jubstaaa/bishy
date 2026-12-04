import { http, type HttpHandler } from 'msw'

import { OTP_CODE } from './fixtures'
import { badRequest, type Guarded, type Path } from './helpers'

const EXPIRES = '2030-01-01T00:00:00Z'
const CHALLENGE = { expireDate: EXPIRES, token: 'account-token' }

export function accountHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    const challenge = (route: string, method: 'post' | 'put') =>
        http[method](path(route), () => guarded(() => CHALLENGE))
    const otpChecked = (route: string) =>
        http.post(path(route), async ({ request }) => {
            const { otpCode } = (await request.json()) as { otpCode: string }
            return otpCode === OTP_CODE
                ? guarded(() => ({}))
                : badRequest('Doğrulama kodu hatalı.')
        })
    return [
        challenge('/Customer/Users/PhoneNumber', 'put'),
        otpChecked('/Customer/Users/PhoneNumber/Verify'),
        challenge('/Customer/Users/Email', 'put'),
        otpChecked('/Customer/Users/Email/Verify'),
        challenge('/Customer/Verifications/Email', 'post'),
        otpChecked('/Customer/Verifications/Email/Complete'),
        http.post(path('/Customer/Verifications/Address'), () =>
            guarded(() => ({}))
        ),
        http.put(path('/Common/Users/Profile'), () => guarded(() => ({}))),
        http.delete(path('/Common/Users/Picture'), () => guarded(() => ({}))),
    ]
}
