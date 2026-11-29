import { z } from 'zod'

export interface FormDeps<Payload> {
    forward: (payload: Payload) => Promise<Response>
    limit: (ip: string) => Promise<boolean>
    siteOrigin: string
    verifyTurnstile: (token: string, ip: string | undefined) => Promise<boolean>
}

export const MAX_BODY_BYTES = 16_384

const envelope = z.object({
    faxNumber: z.string().max(200).optional(),
    turnstileToken: z.string().min(1).max(2048),
})

type Body = { body: unknown } | { response: Response }

export async function handleForm<Schema extends z.ZodType>(
    request: Request,
    schema: Schema,
    deps: FormDeps<z.output<Schema>>
): Promise<Response> {
    const origin = request.headers.get('origin')
    if (origin !== null && origin !== deps.siteOrigin) {
        return reply(403, 'forbidden-origin')
    }

    const ip = request.headers.get('cf-connecting-ip') ?? undefined
    if (!(await deps.limit(ip ?? 'unknown'))) {
        return reply(429, 'rate-limited')
    }

    const read = await readBody(request)
    if ('response' in read) {
        return read.response
    }
    const { body } = read

    const checked = envelope.safeParse(body)
    if (!checked.success) {
        return reply(422, 'invalid')
    }
    if (checked.data.faxNumber) {
        return reply(200, 'accepted')
    }

    const payload = schema.safeParse(body)
    if (!payload.success) {
        return reply(422, 'invalid')
    }

    if (!(await deps.verifyTurnstile(checked.data.turnstileToken, ip))) {
        return reply(403, 'captcha-failed')
    }

    try {
        const response = await deps.forward(payload.data)
        return response.ok
            ? reply(200, 'accepted')
            : forwardedStatus(response.status)
    } catch {
        return reply(502, 'unavailable')
    }
}

function forwardedStatus(status: number): Response {
    if (status === 400 || status === 422) {
        return reply(422, 'invalid')
    }
    return reply(502, 'unavailable')
}

async function readBody(request: Request): Promise<Body> {
    if (!request.headers.get('content-type')?.startsWith('application/json')) {
        return { response: reply(415, 'unsupported-media-type') }
    }
    const text = await request.text()
    if (new TextEncoder().encode(text).byteLength > MAX_BODY_BYTES) {
        return { response: reply(413, 'too-large') }
    }
    try {
        return { body: JSON.parse(text) as unknown }
    } catch {
        return { response: reply(400, 'invalid-json') }
    }
}

function reply(status: number, code: string): Response {
    return Response.json({ code, ok: status < 300 }, { status })
}
