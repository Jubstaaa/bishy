import type { StatusTone } from '@bishy/dashboard'

import { t } from '@/copy'

export interface ToneOption {
    label: string
    tone: StatusTone
    value: number
}

export const FEEDBACK_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.feedbacks.status.inProgress'),
        tone: 'warning',
        value: 0,
    },
    {
        label: t('backoffice.feedbacks.status.resolved'),
        tone: 'success',
        value: 1,
    },
]

export const CALL_REQUEST_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.callRequests.status.pending'),
        tone: 'warning',
        value: 0,
    },
    {
        label: t('backoffice.callRequests.status.unanswered'),
        tone: 'danger',
        value: 1,
    },
    {
        label: t('backoffice.callRequests.status.busy'),
        tone: 'neutral',
        value: 2,
    },
    {
        label: t('backoffice.callRequests.status.called'),
        tone: 'success',
        value: 3,
    },
]

export const USER_TYPES = [
    { label: t('backoffice.userTypes.customer'), value: 0 },
    { label: t('backoffice.userTypes.employee'), value: 1 },
    { label: t('backoffice.userTypes.brand'), value: 2 },
    { label: t('backoffice.userTypes.corporate'), value: 3 },
]

export const PLATFORM_TYPES = [
    { label: t('backoffice.platformTypes.all'), value: 0 },
    { label: t('backoffice.platformTypes.app'), value: 1 },
    { label: t('backoffice.platformTypes.web'), value: 2 },
]

export const FEEDBACK_TEMPLATE_TYPES = [
    { label: t('backoffice.feedbackTemplates.types.inApp'), value: 0 },
    { label: t('backoffice.feedbackTemplates.types.login'), value: 1 },
]

export const FIELD_TYPES = [
    { label: t('backoffice.fieldTypes.date'), value: 0 },
    { label: t('backoffice.fieldTypes.time'), value: 1 },
    { label: t('backoffice.fieldTypes.dateTime'), value: 2 },
    { label: t('backoffice.fieldTypes.name'), value: 3 },
    { label: t('backoffice.fieldTypes.amount'), value: 4 },
    { label: t('backoffice.fieldTypes.percentage'), value: 5 },
]

export const NOTIFICATION_TYPES = [
    { label: t('backoffice.notificationTypes.none'), value: 0 },
    { label: t('backoffice.notificationTypes.transaction'), value: 1 },
    { label: t('backoffice.notificationTypes.announcement'), value: 2 },
    { label: t('backoffice.notificationTypes.celebration'), value: 3 },
    { label: t('backoffice.notificationTypes.newReference'), value: 4 },
    { label: t('backoffice.notificationTypes.feedback'), value: 5 },
    { label: t('backoffice.notificationTypes.callRequest'), value: 6 },
    { label: t('backoffice.notificationTypes.transferRequest'), value: 7 },
    { label: t('backoffice.notificationTypes.fortuneWheelSpin'), value: 8 },
]

export const TRANSACTION_TYPES = [
    { label: t('backoffice.transactionTypes.none'), value: 0 },
    { label: t('backoffice.transactionTypes.cancel'), value: 1 },
    { label: t('backoffice.transactionTypes.withdraw'), value: 2 },
    { label: t('backoffice.transactionTypes.payment'), value: 3 },
    { label: t('backoffice.transactionTypes.deposit'), value: 4 },
    { label: t('backoffice.transactionTypes.cashback'), value: 5 },
    { label: t('backoffice.transactionTypes.transfer'), value: 6 },
    { label: t('backoffice.transactionTypes.refund'), value: 7 },
    { label: t('backoffice.transactionTypes.reward'), value: 8 },
    { label: t('backoffice.transactionTypes.fee'), value: 9 },
    { label: t('backoffice.transactionTypes.buy'), value: 10 },
    { label: t('backoffice.transactionTypes.sell'), value: 11 },
]

export const FORTUNE_WHEEL_TYPES = [
    { label: t('backoffice.fortuneWheels.types.pass'), value: 0 },
    { label: t('backoffice.fortuneWheels.types.reward'), value: 1 },
    { label: t('backoffice.fortuneWheels.types.tryAgain'), value: 2 },
]

export const CURRENCY_TYPES = [
    { label: t('backoffice.currencies.types.fiat'), value: 0 },
    { label: t('backoffice.currencies.types.point'), value: 1 },
    { label: t('backoffice.currencies.types.preciousMetal'), value: 2 },
    { label: t('backoffice.currencies.types.crypto'), value: 3 },
]

export const STORY_TYPES = [
    { label: t('backoffice.stories.types.none'), value: 0 },
    { label: t('backoffice.stories.types.web'), value: 1 },
    { label: t('backoffice.stories.types.cashback'), value: 2 },
    { label: t('backoffice.stories.types.fortuneWheel'), value: 3 },
]
