import type { I18nProvider } from '@refinedev/core'

import { t } from '../copy'

const ACTION_LABELS: Record<string, string> = {
    'actions.create': t('dashboard.shell.actions.create'),
    'actions.edit': t('dashboard.shell.actions.edit'),
    'actions.list': t('dashboard.shell.actions.list'),
    'actions.show': t('dashboard.shell.actions.show'),
}

export function createI18nProvider(
    resourceLabels: Record<string, string> = {}
): I18nProvider {
    return {
        changeLocale: () => Promise.resolve(),
        getLocale: () => 'tr',
        translate: (key, _options, defaultMessage) =>
            ACTION_LABELS[key] ?? resourceLabels[key] ?? defaultMessage ?? key,
    }
}
