import { t } from '@/copy'

export type MessageMode = 'manual' | 'template'

export const MESSAGE_MODES: { label: string; value: MessageMode }[] = [
    { label: t('backoffice.messaging.tabs.template'), value: 'template' },
    { label: t('backoffice.messaging.tabs.manual'), value: 'manual' },
]
