import { ApiError } from '@bishy/auth'

import type { AppError, AppErrorKind } from './app-error'

import { t } from '../copy'
import { parseBody } from './response-body'
import { supportCodeOf } from './support-code'
import { UserFacingError } from './user-facing-error'

const BUSINESS_MESSAGE_KINDS: ReadonlySet<AppErrorKind> = new Set([
    'blocked',
    'conflict',
    'validation',
])
const RETRYABLE_KINDS: ReadonlySet<AppErrorKind> = new Set([
    'network',
    'rateLimited',
    'server',
    'timeout',
])
const FETCH_FAILURE = /fetch|load failed|network/i
const UNCERTAIN_STATUSES: ReadonlySet<number> = new Set([502, 504])

export function classifyError(error: unknown): AppError {
    if (error instanceof ApiError) return fromApiError(error)
    if (error instanceof UserFacingError)
        return build('validation', 0, { message: error.message })
    if (isTimeout(error)) return build('timeout', 0)
    if (isFetchFailure(error)) return build('network', 0)
    return build('unknown', 0)
}

function build(
    kind: AppErrorKind,
    status: number,
    extra: Partial<
        Pick<AppError, 'fieldErrors' | 'retryAfterSeconds' | 'supportCode'> & {
            message: string | undefined
        }
    > = {}
): AppError {
    return {
        fieldErrors: extra.fieldErrors ?? {},
        kind,
        message: extra.message ?? defaultMessage(kind, extra.retryAfterSeconds),
        outcomeUncertain:
            kind === 'network' ||
            kind === 'timeout' ||
            UNCERTAIN_STATUSES.has(status),
        retryable: RETRYABLE_KINDS.has(kind),
        retryAfterSeconds: extra.retryAfterSeconds,
        status,
        supportCode: extra.supportCode,
    }
}

function defaultMessage(kind: AppErrorKind, retryAfter?: number): string {
    if (kind === 'rateLimited' && retryAfter !== undefined)
        return t('errors.rateLimitedAfter', { seconds: String(retryAfter) })
    return t(`errors.${kind}`)
}

function fromApiError(error: ApiError): AppError {
    const kind = kindOfStatus(error.status)
    const body = parseBody(error.body)
    const retryAfterSeconds = retryAfterOf(error.headers)
    const userSafe = BUSINESS_MESSAGE_KINDS.has(kind)
    return build(kind, error.status, {
        fieldErrors: body.fieldErrors,
        message: userSafe ? body.message : undefined,
        retryAfterSeconds,
        supportCode: supportCodeOf(error.headers, body.traceId),
    })
}

function isFetchFailure(error: unknown): boolean {
    return error instanceof TypeError && FETCH_FAILURE.test(error.message)
}

function isTimeout(error: unknown): boolean {
    return (
        error instanceof DOMException &&
        (error.name === 'TimeoutError' || error.name === 'AbortError')
    )
}

function kindOfStatus(status: number): AppErrorKind {
    if (status === 400 || status === 422) return 'validation'
    if (status === 401) return 'unauthorized'
    if (status === 403) return 'forbidden'
    if (status === 404) return 'notFound'
    if (status === 408) return 'timeout'
    if (status === 409) return 'conflict'
    if (status === 423) return 'blocked'
    if (status === 429) return 'rateLimited'
    if (status >= 500) return 'server'
    return 'unknown'
}

function retryAfterOf(headers: Headers | undefined): number | undefined {
    const seconds = Number(headers?.get('retry-after'))
    return Number.isInteger(seconds) && seconds > 0 ? seconds : undefined
}
