import { http, type HttpHandler, HttpResponse } from 'msw'

import { OTP_CODE } from './fixtures'
import { badRequest, type Path } from './helpers'

export const REGISTERED_PHONE = '5551234567'
const CODE_TOKEN = {
    expireDate: '2030-01-01T00:00:00Z',
    refreshTokenExpireDate: '2030-01-08T00:00:00Z',
    timezone: 'Europe/Istanbul',
    type: 3,
}

const named = (id: string, name: string) => ({
    createDate: '2025-01-01T00:00:00Z',
    id,
    name,
    status: 0,
})

export function registerHandlers(path: Path): HttpHandler[] {
    return [
        http.post(path('/Customer/Auth/Register'), async ({ request }) => {
            const { phone } = (await request.json()) as { phone: string }
            return phone === REGISTERED_PHONE
                ? badRequest('Bu telefon numarası zaten kullanımda.')
                : HttpResponse.json(CODE_TOKEN)
        }),
        http.post(
            path('/Customer/Auth/Register/Verify'),
            async ({ request }) => {
                const { otpCode } = (await request.json()) as {
                    otpCode: string
                }
                return otpCode === OTP_CODE
                    ? HttpResponse.json({ ...CODE_TOKEN, type: 4 })
                    : badRequest('Doğrulama kodu hatalı.')
            }
        ),
        http.post(path('/Customer/Auth/Register/Info'), () =>
            HttpResponse.json({})
        ),
        http.get(path('/Common/Addresses/Countries'), () =>
            HttpResponse.json([
                named('c0000000-0000-4000-8000-000000000001', 'Türkiye'),
            ])
        ),
        http.get(path('/Common/Addresses/Cities'), () =>
            HttpResponse.json([
                named('c0000000-0000-4000-8000-000000000002', 'İstanbul'),
            ])
        ),
        http.get(path('/Common/Addresses/Districts'), () =>
            HttpResponse.json([
                named('c0000000-0000-4000-8000-000000000003', 'Kadıköy'),
            ])
        ),
        http.get(path('/Common/Addresses/Neighbourhoods'), () =>
            HttpResponse.json([
                named('c0000000-0000-4000-8000-000000000004', 'Moda'),
            ])
        ),
    ]
}
