import { t } from '../copy'

export function apiErrorMessage(error: unknown): string {
    return error instanceof Error && error.message
        ? error.message
        : t('dashboard.kit.error')
}
