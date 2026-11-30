import { z } from 'zod'

const errorBodySchema = z.object({ error: z.string() })
const problemDetailsSchema = z.object({ title: z.string() })

export class ApiError extends Error {
    readonly body: unknown
    readonly headers: Headers | undefined
    readonly status: number

    constructor(
        status: number,
        message: string,
        details: { body?: unknown; headers?: Headers } = {}
    ) {
        super(message)
        this.name = 'ApiError'
        this.status = status
        this.body = details.body
        this.headers = details.headers
    }
}

export function toApiError(body: unknown, response?: Response): ApiError {
    if (body instanceof ApiError) return body
    const status = response?.status ?? 0
    return new ApiError(status, messageOf(body, response), {
        body,
        headers: response?.headers,
    })
}

function messageOf(body: unknown, response?: Response): string {
    const error = errorBodySchema.safeParse(body)
    if (error.success) return error.data.error
    const problem = problemDetailsSchema.safeParse(body)
    if (problem.success) return problem.data.title
    if (typeof body === 'string' && body.length > 0) return body
    if (body instanceof Error) return body.message
    return response?.statusText ?? 'Request failed'
}
