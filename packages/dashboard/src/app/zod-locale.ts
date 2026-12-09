import { storedLocale } from '@bishy/i18n'
import { z } from 'zod'

import { t } from '../copy'

export function configureZod(): void {
    z.config({
        ...(storedLocale() === 'en' ? z.locales.en() : z.locales.tr()),
        customError: issue =>
            issue.code === 'invalid_type' &&
            (issue.input === undefined || issue.input === null)
                ? t('dashboard.form.required')
                : undefined,
    })
}
