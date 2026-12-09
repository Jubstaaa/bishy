import { loadTranslator, storedLocale } from '@bishy/i18n'

export const t = await loadTranslator(storedLocale(), 'backoffice')
