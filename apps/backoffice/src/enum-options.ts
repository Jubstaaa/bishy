import type { EmployeeGetLogsViewModel } from '@bishy/api'

import {
    CallRequestStatus,
    CurrencyType,
    DeliveryStatus,
    EntityPlatformType,
    FeedbackStatus,
    FeedbackTemplateType,
    FieldType,
    FortuneWheelType,
    LogType,
    NotificationType,
    ProductType,
    StoryType,
    TokenType,
    TransactionType,
    UserNoteType,
    UserType,
} from '@bishy/api'
import {
    enumOptions,
    type FilterMetaOption,
    type StatusTone,
} from '@bishy/dashboard'

import { t } from '@/copy'

export function yesNo(value: boolean): string {
    return t(value ? 'backoffice.common.yes' : 'backoffice.common.no')
}

export const YES_NO: FilterMetaOption[] = [
    { label: yesNo(true), value: true },
    { label: yesNo(false), value: false },
]

export interface ToneOption {
    label: string
    tone: StatusTone
    value: number
}

export const FEEDBACK_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.feedbacks.status.inProgress'),
        tone: 'warning',
        value: FeedbackStatus.IN_PROGRESS,
    },
    {
        label: t('backoffice.feedbacks.status.resolved'),
        tone: 'success',
        value: FeedbackStatus.RESOLVED,
    },
]

export const CALL_REQUEST_STATUSES: ToneOption[] = [
    {
        label: t('backoffice.callRequests.status.pending'),
        tone: 'warning',
        value: CallRequestStatus.PENDING,
    },
    {
        label: t('backoffice.callRequests.status.unanswered'),
        tone: 'danger',
        value: CallRequestStatus.UN_ANSWERED,
    },
    {
        label: t('backoffice.callRequests.status.busy'),
        tone: 'neutral',
        value: CallRequestStatus.BUSY,
    },
    {
        label: t('backoffice.callRequests.status.called'),
        tone: 'success',
        value: CallRequestStatus.CALLED,
    },
]

export const USER_TYPES = enumOptions(UserType, {
    BRAND: t('backoffice.userTypes.brand'),
    CORPORATE: t('backoffice.userTypes.corporate'),
    CUSTOMER: t('backoffice.userTypes.customer'),
    EMPLOYEE: t('backoffice.userTypes.employee'),
})

export const PLATFORM_TYPES = enumOptions(EntityPlatformType, {
    ALL: t('backoffice.platformTypes.all'),
    APP: t('backoffice.platformTypes.app'),
    WEB: t('backoffice.platformTypes.web'),
})

export const FEEDBACK_TEMPLATE_TYPES = enumOptions(FeedbackTemplateType, {
    IN_APP: t('backoffice.feedbackTemplates.types.inApp'),
    LOGIN: t('backoffice.feedbackTemplates.types.login'),
})

export const FIELD_TYPES = enumOptions(FieldType, {
    AMOUNT: t('backoffice.fieldTypes.amount'),
    DATE: t('backoffice.fieldTypes.date'),
    DATE_TIME: t('backoffice.fieldTypes.dateTime'),
    NAME: t('backoffice.fieldTypes.name'),
    PERCENTAGE: t('backoffice.fieldTypes.percentage'),
    TIME: t('backoffice.fieldTypes.time'),
})

export const NOTIFICATION_TYPES = enumOptions(NotificationType, {
    ANNOUNCEMENT: t('backoffice.notificationTypes.announcement'),
    CALL_REQUEST: t('backoffice.notificationTypes.callRequest'),
    CELEBRATION: t('backoffice.notificationTypes.celebration'),
    FEEDBACK: t('backoffice.notificationTypes.feedback'),
    FORTUNE_WHEEL_SPIN: t('backoffice.notificationTypes.fortuneWheelSpin'),
    NEW_REFERENCE: t('backoffice.notificationTypes.newReference'),
    NONE: t('backoffice.notificationTypes.none'),
    TRANSACTION: t('backoffice.notificationTypes.transaction'),
    TRANSFER_REQUEST: t('backoffice.notificationTypes.transferRequest'),
})

export const TRANSACTION_TYPES = enumOptions(TransactionType, {
    BUY: t('backoffice.transactionTypes.buy'),
    CANCEL: t('backoffice.transactionTypes.cancel'),
    CASHBACK: t('backoffice.transactionTypes.cashback'),
    DEPOSIT: t('backoffice.transactionTypes.deposit'),
    FEE: t('backoffice.transactionTypes.fee'),
    NONE: t('backoffice.transactionTypes.none'),
    PAYMENT: t('backoffice.transactionTypes.payment'),
    REFUND: t('backoffice.transactionTypes.refund'),
    REWARD: t('backoffice.transactionTypes.reward'),
    SELL: t('backoffice.transactionTypes.sell'),
    TRANSFER: t('backoffice.transactionTypes.transfer'),
    WITHDRAW: t('backoffice.transactionTypes.withdraw'),
})

export const FORTUNE_WHEEL_TYPES = enumOptions(FortuneWheelType, {
    PASS: t('backoffice.customerTabs.wheel.types.pass'),
    REWARD: t('backoffice.customerTabs.wheel.types.reward'),
    TRY_AGAIN: t('backoffice.customerTabs.wheel.types.newSpinAdded'),
})

export const USER_NOTE_TYPES = enumOptions(UserNoteType, {
    IMPORTANT: t('backoffice.customerTabs.notes.types.important'),
    NORMAL: t('backoffice.customerTabs.notes.types.normal'),
})

export const CURRENCY_TYPES = enumOptions(CurrencyType, {
    CRYPTO: t('backoffice.currencies.types.crypto'),
    FIAT: t('backoffice.currencies.types.fiat'),
    POINT: t('backoffice.currencies.types.point'),
    PRECIOUS_METAL: t('backoffice.currencies.types.preciousMetal'),
})

export const STORY_TYPES = enumOptions(StoryType, {
    CASHBACK: t('backoffice.stories.types.cashback'),
    FORTUNE_WHEEL: t('backoffice.stories.types.fortuneWheel'),
    NONE: t('backoffice.stories.types.none'),
    WEB: t('backoffice.stories.types.web'),
})

export const PRODUCT_TYPES = enumOptions(ProductType, {
    GIFT_CARD: t('backoffice.products.types.giftCard'),
    PHYSICAL: t('backoffice.products.types.physical'),
})

export const DELIVERY_STATUSES = enumOptions(DeliveryStatus, {
    CANCELLED: t('backoffice.productStocks.deliveryStatuses.cancelled'),
    CREATED: t('backoffice.productStocks.deliveryStatuses.created'),
    DELIVERED: t('backoffice.productStocks.deliveryStatuses.delivered'),
    DISPATCHED: t('backoffice.productStocks.deliveryStatuses.dispatched'),
    FAILED_DELIVERY: t(
        'backoffice.productStocks.deliveryStatuses.failedDelivery'
    ),
    IN_TRANSIT: t('backoffice.productStocks.deliveryStatuses.inTransit'),
    NONE: t('backoffice.productStocks.deliveryStatuses.none'),
    OUT_FOR_DELIVERY: t(
        'backoffice.productStocks.deliveryStatuses.outForDelivery'
    ),
    PROCESSING: t('backoffice.productStocks.deliveryStatuses.processing'),
    RETURNED: t('backoffice.productStocks.deliveryStatuses.returned'),
})

export const LOG_TYPES = enumOptions(LogType, {
    ERROR: t('backoffice.logs.logTypes.error'),
    FATAL: t('backoffice.logs.logTypes.fatal'),
    INFO: t('backoffice.logs.logTypes.info'),
    UNKNOWN: t('backoffice.logs.logTypes.unknown'),
    WARNING: t('backoffice.logs.logTypes.warning'),
})

export const TOKEN_TYPES = enumOptions(TokenType, {
    ACCESS: t('backoffice.logs.tokenTypes.access'),
    CREATE_PROFILE: t('backoffice.logs.tokenTypes.createProfile'),
    FORGOT_PASSWORD_VERIFY: t(
        'backoffice.logs.tokenTypes.forgotPasswordVerify'
    ),
    LOGIN_VERIFY: t('backoffice.logs.tokenTypes.loginVerify'),
    REGISTER_VERIFY: t('backoffice.logs.tokenTypes.registerVerify'),
    RESET_PASSWORD: t('backoffice.logs.tokenTypes.resetPassword'),
})

export const LOG_PLATFORMS: {
    label: string
    value: NonNullable<EmployeeGetLogsViewModel['platformType']>
}[] = [
    { label: t('backoffice.logs.platforms.app'), value: 0 },
    { label: t('backoffice.logs.platforms.web'), value: 1 },
]
