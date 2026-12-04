import { z } from 'zod'

const businessBody = z.object({ error: z.string().min(1) })
const problemBody = z.object({
    detail: z.string().min(1).optional(),
    errors: z.record(z.string(), z.array(z.string())).optional(),
    traceId: z.string().min(1).optional(),
})

export interface ParsedBody {
    fieldErrors: Record<string, string>
    message: string | undefined
    traceId: string | undefined
}

export function parseBody(body: unknown): ParsedBody {
    const business = businessBody.safeParse(body)
    if (business.success)
        return {
            fieldErrors: {},
            message: business.data.error,
            traceId: undefined,
        }
    const problem = problemBody.safeParse(body)
    if (problem.success)
        return {
            fieldErrors: toFieldErrors(problem.data.errors ?? {}),
            message: problem.data.detail,
            traceId: problem.data.traceId,
        }
    return { fieldErrors: {}, message: undefined, traceId: undefined }
}

function toFieldErrors(errors: Record<string, string[]>) {
    const fieldErrors: Record<string, string> = {}
    for (const [path, messages] of Object.entries(errors)) {
        const first = messages[0]
        if (first !== undefined) fieldErrors[toFieldName(path)] = first
    }
    return fieldErrors
}

function toFieldName(path: string): string {
    return path
        .split('.')
        .map(segment => segment.charAt(0).toLowerCase() + segment.slice(1))
        .join('.')
}
