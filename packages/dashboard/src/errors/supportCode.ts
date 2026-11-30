export function supportCodeOf(
    headers: Headers | undefined,
    traceId: string | undefined
): string | undefined {
    const requestId = headers?.get('x-request-id')
    if (requestId) return requestId
    const traceParent = headers?.get('traceparent')?.split('-')[1]
    return traceParent ?? traceId
}
