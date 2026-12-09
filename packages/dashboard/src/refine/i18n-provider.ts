import type { I18nProvider } from '@refinedev/core'

import { storedLocale } from '@bishy/i18n'

import { t } from '../copy'

const ACTION_LABELS: Record<string, string> = {
    'actions.create': t('dashboard.shell.actions.create'),
    'actions.edit': t('dashboard.shell.actions.edit'),
    'actions.list': t('dashboard.shell.actions.list'),
    'actions.show': t('dashboard.shell.actions.show'),
    'notifications.createError': t('errors.actionFailed'),
    'notifications.createSuccess': t('errors.actionSucceeded'),
    'notifications.deleteError': t('errors.actionFailed'),
    'notifications.deleteSuccess': t('errors.actionSucceeded'),
    'notifications.editError': t('errors.actionFailed'),
    'notifications.editSuccess': t('errors.actionSucceeded'),
    'notifications.error': t('errors.actionFailed'),
    'notifications.success': t('errors.succeeded'),
}

export function createI18nProvider(
    resourceLabels: Record<string, string> = {}
): I18nProvider {
    return {
        changeLocale: () => Promise.resolve(),
        getLocale: storedLocale,
        translate: (key, _options, defaultMessage) =>
            ACTION_LABELS[key] ?? resourceLabels[key] ?? defaultMessage ?? key,
    }
}
