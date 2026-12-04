import type { CustomerCreateFriendForCustomerModel } from '@bishy/api'

import { z } from 'zod'

import { t } from '@/copy'
import { recipientValidators, toPhoneNumber } from '@/money/recipient'

export const FRIEND_METHODS = ['accountCode', 'phone', 'email'] as const

export const friendSchema = z
    .object({
        method: z.enum(FRIEND_METHODS),
        value: z.string().trim(),
    })
    .superRefine(({ method, value }, context) => {
        if (!recipientValidators[method](value))
            context.addIssue({
                code: 'custom',
                message: t(`customer.friends.add.${method}Invalid`),
                path: ['value'],
            })
    })

export type FriendValues = z.infer<typeof friendSchema>

export function toFriendBody({
    method,
    value,
}: FriendValues): CustomerCreateFriendForCustomerModel {
    switch (method) {
        case 'accountCode':
            return { accountCode: value }
        case 'email':
            return { email: value }
        case 'phone':
            return { phoneNumber: toPhoneNumber(value) }
    }
}
