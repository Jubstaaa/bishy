import type {
    CustomerGetFeedbackTemplatesForCustomerViewModel,
    EmployeeGetFeedbackByIdForCustomerViewModel,
} from '@bishy/api'

export const FEEDBACK_TEMPLATE_ID = 'fe000000-0000-4000-8000-000000000001'
export const ANSWERED_FEEDBACK_ID = 'f2000000-0000-4000-8000-000000000001'
export const OPEN_FEEDBACK_ID = 'f2000000-0000-4000-8000-000000000002'
export const ACTIVE_CALL_REQUEST_ERROR = 'Aktif bir aranma talebin var.'

export const customerFeedbackTemplates: CustomerGetFeedbackTemplatesForCustomerViewModel[] =
    [
        {
            id: FEEDBACK_TEMPLATE_ID,
            message: 'Uygulama hakkında ne düşünüyorsun?',
            title: 'Genel görüş',
        },
        {
            id: 'fe000000-0000-4000-8000-000000000002',
            message: 'Para transferinde bir sorun yaşadım.',
            title: 'Transfer sorunu',
        },
    ]

const stamp = { createDate: '2026-11-20T09:00:00Z', status: 0 } as const

export const customerFeedbacks: EmployeeGetFeedbackByIdForCustomerViewModel[] =
    [
        {
            ...stamp,
            date: '2026-11-20T09:00:00Z',
            feedbackStatus: 1,
            id: ANSWERED_FEEDBACK_ID,
            message: 'Uygulama hakkında ne düşünüyorsun?',
            response: 'Geri bildirimin için teşekkürler.',
            title: 'Genel görüş',
        },
        {
            ...stamp,
            date: '2026-11-25T09:00:00Z',
            feedbackStatus: 0,
            id: OPEN_FEEDBACK_ID,
            message: 'Para transferinde bir sorun yaşadım.',
            title: 'Transfer sorunu',
        },
    ]
