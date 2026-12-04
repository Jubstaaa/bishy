import { t } from '../copy'
import { classifyError } from '../errors/classify-error'

export function apiErrorMessage(
    error: unknown,
    { moneyFlow = false }: { moneyFlow?: boolean } = {}
): string {
    const appError = classifyError(error)
    if (moneyFlow && appError.outcomeUncertain)
        return t('errors.uncertainOutcome')
    if (
        appError.supportCode !== undefined &&
        (appError.kind === 'server' || appError.kind === 'unknown')
    )
        return `${appError.message} ${t('errors.supportCode', { code: appError.supportCode })}`
    return appError.message
}
