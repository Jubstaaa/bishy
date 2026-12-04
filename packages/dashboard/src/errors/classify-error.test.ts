import { ApiError } from '@bishy/auth'
import { describe, expect, it } from 'vitest'

import { apiErrorMessage } from '../form/api-error-message'
import { classifyError } from './classify-error'
import { UserFacingError } from './user-facing-error'

function apiFailure(
    status: number,
    body: unknown,
    headers: Record<string, string> = {}
) {
    return new ApiError(status, 'request failed', {
        body,
        headers: new Headers(headers),
    })
}

describe('classifyError', () => {
    it('keeps the business message of a 409 JSON error body', () => {
        const error = classifyError(
            apiFailure(409, { error: 'Bu telefon zaten kayıtlı.' })
        )
        expect(error).toMatchObject({
            kind: 'conflict',
            message: 'Bu telefon zaten kayıtlı.',
            retryable: false,
            status: 409,
        })
    })

    it('never shows the backend text of a 5xx', () => {
        const error = classifyError(
            apiFailure(500, { error: 'NullReferenceException at Foo.Bar' })
        )
        expect(error.kind).toBe('server')
        expect(error.message).toBe(
            'Sunucuda bir sorun oluştu. Biraz sonra tekrar dene.'
        )
        expect(error.retryable).toBe(true)
    })

    it('reads RFC 9457 field errors and lower-cases the field path', () => {
        const error = classifyError(
            apiFailure(400, {
                errors: {
                    'Address.City': ['Şehir zorunlu.', 'Başka'],
                    'PhoneNumber': ['Telefon geçersiz.'],
                },
                title: 'One or more validation errors occurred.',
                traceId: '00-abc-def-00',
            })
        )
        expect(error.kind).toBe('validation')
        expect(error.fieldErrors).toEqual({
            'address.city': 'Şehir zorunlu.',
            'phoneNumber': 'Telefon geçersiz.',
        })
        expect(error.message).toBe('Girdiğin bilgileri kontrol et.')
        expect(error.supportCode).toBe('00-abc-def-00')
    })

    it('uses the problem detail of a 422 as the message', () => {
        const error = classifyError(
            apiFailure(422, { detail: 'Tutar limiti aşıldı.' })
        )
        expect(error).toMatchObject({
            kind: 'validation',
            message: 'Tutar limiti aşıldı.',
        })
    })

    it('does not leak a Cloudflare HTML challenge page', () => {
        const error = classifyError(
            apiFailure(403, '<!DOCTYPE html><title>Just a moment...</title>')
        )
        expect(error.kind).toBe('forbidden')
        expect(error.message).toBe('Bu işlem için yetkin yok.')
        const gateway = classifyError(apiFailure(503, '<html>error</html>'))
        expect(gateway.message).not.toContain('<')
    })

    it('classifies a failed fetch as network', () => {
        const error = classifyError(new TypeError('Failed to fetch'))
        expect(error).toMatchObject({
            kind: 'network',
            outcomeUncertain: true,
            retryable: true,
        })
    })

    it.each(['TimeoutError', 'AbortError'])(
        'classifies %s as timeout',
        name => {
            const error = classifyError(new DOMException('x', name))
            expect(error.kind).toBe('timeout')
        }
    )

    it('reads Retry-After of a 429', () => {
        const error = classifyError(
            apiFailure(429, { error: 'Too many' }, { 'Retry-After': '30' })
        )
        expect(error).toMatchObject({
            kind: 'rateLimited',
            message: 'Çok fazla deneme yaptın. 30 saniye sonra tekrar dene.',
            retryAfterSeconds: 30,
        })
    })

    it('maps the remaining statuses', () => {
        const kinds = [401, 403, 404, 423, 502].map(
            status => classifyError(apiFailure(status, {})).kind
        )
        expect(kinds).toEqual([
            'unauthorized',
            'forbidden',
            'notFound',
            'blocked',
            'server',
        ])
    })

    it('takes the support code from x-request-id, then traceparent', () => {
        const id = classifyError(
            apiFailure(500, {}, { 'x-request-id': 'req-1' })
        )
        const trace = classifyError(
            apiFailure(500, {}, { traceparent: '00-trace123-span-01' })
        )
        const none = classifyError(apiFailure(500, {}))
        expect([id.supportCode, trace.supportCode, none.supportCode]).toEqual([
            'req-1',
            'trace123',
            undefined,
        ])
    })

    it('falls back to unknown for anything else', () => {
        expect(classifyError('boom').kind).toBe('unknown')
        expect(classifyError(new Error('x')).kind).toBe('unknown')
    })
})

describe('programmer errors', () => {
    it('does not call a render-time TypeError a network failure', () => {
        const error = classifyError(
            new TypeError("Cannot read properties of undefined (reading 'x')")
        )
        expect(error.kind).toBe('unknown')
    })
})

describe('apiErrorMessage', () => {
    it('warns about an uncertain outcome in money flows only', () => {
        const failure = new TypeError('Failed to fetch')
        expect(apiErrorMessage(failure, { moneyFlow: true })).toBe(
            'İşlem sonucu belirsiz, işlemlerini kontrol et.'
        )
        expect(apiErrorMessage(failure)).toContain('Bağlantı kurulamadı')
    })

    it('appends the support code to a server error', () => {
        expect(
            apiErrorMessage(apiFailure(500, {}, { 'x-request-id': 'abc' }))
        ).toContain('Destek kodu: abc')
    })
})

describe('UserFacingError', () => {
    it('keeps its own Turkish message', () => {
        expect(
            classifyError(new UserFacingError('Sözleşmeyi onayla.'))
        ).toMatchObject({ kind: 'validation', message: 'Sözleşmeyi onayla.' })
    })
})
