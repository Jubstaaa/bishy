import { customerAccount } from './customerAccount'
import { customerFriends } from './customerFriends'
import { customerInstruments } from './customerInstruments'
import { customerMoney } from './customerMoney'
import { customerRewards } from './customerRewards'
import { customerShared } from './customerShared'
import { customerSupport } from './customerSupport'

export const customer = {
    ...customerAccount,
    ...customerFriends,
    ...customerInstruments,
    ...customerMoney,
    ...customerRewards,
    ...customerShared,
    ...customerSupport,
} as const
