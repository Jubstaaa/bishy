import { z } from 'zod'

import { t } from '../copy'

export function configureZod(): void {
    z.config({
        ...z.locales.tr(),
        customError: issue =>
            issue.code === 'invalid_type' &&
            (issue.input === undefined || issue.input === null)
                ? t('dashboard.form.required')
                : undefined,
    })
}
