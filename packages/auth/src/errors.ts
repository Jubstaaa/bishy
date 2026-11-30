import { z } from 'zod'

const errorBodySchema = z.object({ error: z.string() })
const problemDetailsSchema = z.object({ title: z.string() })

export class ApiError extends Error {
    readonly status: number

    constructor(status: number, message: string) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

export function toApiError(body: unknown, response?: Response): ApiError {
    if (body instanceof ApiError) return body
    const status = response?.status ?? 0
    return new ApiError(status, messageOf(body, response))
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
