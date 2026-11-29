import { describe, expect, it, vi } from 'vitest'
import { z } from 'zod'

import { contactSchema, vposSchema } from './definitions'
import { type FormDeps, handleForm, MAX_BODY_BYTES } from './forms'

const ORIGIN = 'https://bishy.com.tr'
const schema = z.object({ name: z.string().min(2) })

function deps(
    overrides: Partial<FormDeps<{ name: string }>> = {}
): FormDeps<{ name: string }> {
    return {
        forward: vi.fn(() =>
            Promise.resolve(new Response('{}', { status: 200 }))
        ),
        limit: vi.fn(() => Promise.resolve(true)),
        siteOrigin: ORIGIN,
        verifyTurnstile: vi.fn(() => Promise.resolve(true)),
        ...overrides,
    }
}

function post(body: unknown, headers: Record<string, string> = {}): Request {
    return new Request(`${ORIGIN}/api/contact`, {
        body: typeof body === 'string' ? body : JSON.stringify(body),
        headers: {
            'content-type': 'application/json',
            'origin': ORIGIN,
            ...headers,
        },
        method: 'POST',
    })
}

const valid = { name: 'Ayşe', turnstileToken: 'tok' }

describe('handleForm', () => {
    it('verifies the captcha, then forwards only the schema fields', async () => {
        const d = deps()
        const response = await handleForm(
            post(valid, { 'cf-connecting-ip': '1.2.3.4' }),
            schema,
            d
        )
        expect(response.status).toBe(200)
        expect(d.verifyTurnstile).toHaveBeenCalledWith('tok', '1.2.3.4')
        expect(d.limit).toHaveBeenCalledWith('1.2.3.4')
        expect(d.forward).toHaveBeenCalledWith({ name: 'Ayşe' })
    })

    it('answers a honeypot hit as a success without forwarding', async () => {
        const d = deps()
        const response = await handleForm(
            post({ ...valid, faxNumber: 'http://spam' }),
            schema,
            d
        )
        expect(response.status).toBe(200)
        expect(d.forward).not.toHaveBeenCalled()
        expect(d.verifyTurnstile).not.toHaveBeenCalled()
    })

    it('forwards a payload whose own website field is filled', async () => {
        const forward = vi.fn(() =>
            Promise.resolve(new Response('{}', { status: 200 }))
        )
        const response = await handleForm(
            post({ turnstileToken: 'tok', website: 'https://example.com' }),
            z.object({ website: z.url() }),
            { ...deps(), forward }
        )
        expect(response.status).toBe(200)
        expect(forward).toHaveBeenCalledWith({ website: 'https://example.com' })
    })

    it('rate limits per ip before reading the body', async () => {
        const d = deps({ limit: vi.fn(() => Promise.resolve(false)) })
        const response = await handleForm(post(valid), schema, d)
        expect(response.status).toBe(429)
        expect(d.verifyTurnstile).not.toHaveBeenCalled()
    })

    it('rejects a failed captcha', async () => {
        const d = deps({ verifyTurnstile: vi.fn(() => Promise.resolve(false)) })
        const response = await handleForm(post(valid), schema, d)
        expect(response.status).toBe(403)
        expect(d.forward).not.toHaveBeenCalled()
    })

    it('validates the payload before spending a captcha token', async () => {
        const d = deps()
        const response = await handleForm(
            post({ name: 'A', turnstileToken: 'tok' }),
            schema,
            d
        )
        expect(response.status).toBe(422)
        expect(d.verifyTurnstile).not.toHaveBeenCalled()
    })

    it('rejects a missing captcha token, other origins, other media types and big bodies', async () => {
        expect(
            (await handleForm(post({ name: 'Ayşe' }), schema, deps())).status
        ).toBe(422)
        expect(
            (
                await handleForm(
                    post(valid, { origin: 'https://evil.example' }),
                    schema,
                    deps()
                )
            ).status
        ).toBe(403)
        expect(
            (
                await handleForm(
                    post(valid, { 'content-type': 'text/plain' }),
                    schema,
                    deps()
                )
            ).status
        ).toBe(415)
        expect(
            (
                await handleForm(
                    post('x'.repeat(MAX_BODY_BYTES + 1)),
                    schema,
                    deps()
                )
            ).status
        ).toBe(413)
        expect((await handleForm(post('{nope'), schema, deps())).status).toBe(
            400
        )
    })

    it('maps backend failures to client and gateway errors', async () => {
        const status = async (code: number) =>
            (
                await handleForm(
                    post(valid),
                    schema,
                    deps({
                        forward: () =>
                            Promise.resolve(new Response('', { status: code })),
                    })
                )
            ).status
        expect(await status(422)).toBe(422)
        expect(await status(400)).toBe(422)
        expect(await status(500)).toBe(502)
        const thrown = await handleForm(
            post(valid),
            schema,
            deps({ forward: () => Promise.reject(new Error('down')) })
        )
        expect(thrown.status).toBe(502)
    })
})

describe('definitions', () => {
    const contact = {
        email: 'a@example.com',
        fullName: 'Ayşe Yılmaz',
        message: 'Merhaba, bir sorum var.',
        phone: '+90 555 123 45 67',
        subject: 'Soru',
    }

    it('accepts a complete contact message and rejects weak ones', () => {
        expect(contactSchema.safeParse(contact).success).toBe(true)
        expect(
            contactSchema.safeParse({ ...contact, email: 'nope' }).success
        ).toBe(false)
        expect(
            contactSchema.safeParse({ ...contact, message: 'kısa' }).success
        ).toBe(false)
        expect(
            contactSchema.safeParse({ ...contact, phone: 'abc' }).success
        ).toBe(false)
    })

    it('checks the tax number and sales numbers of a VPOS application', () => {
        const vpos = {
            address: 'İstanbul, Türkiye',
            averageSales: '500',
            balanceTransferDay: 2,
            companyIndustry: 'Perakende',
            companyName: 'Örnek A.Ş.',
            dailySalesVolume: '10000',
            email: 'a@example.com',
            fullName: 'Ayşe Yılmaz',
            isUsingVpos: false,
            minMaxProductPrice: '10-500',
            monthlySalesVolume: '300000',
            phone: '+90 555 123 45 67',
            taxNumber: '1234567890',
            vposRate: 2.5,
            website: 'https://example.com',
        }
        expect(vposSchema.safeParse(vpos).success).toBe(true)
        expect(
            vposSchema.safeParse({ ...vpos, taxNumber: '123' }).success
        ).toBe(false)
        expect(vposSchema.safeParse({ ...vpos, vposRate: 120 }).success).toBe(
            false
        )
        expect(
            vposSchema.safeParse({ ...vpos, website: 'not a url' }).success
        ).toBe(false)
    })
})
