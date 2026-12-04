import { customerAccount } from './customer-account'
import { customerFriends } from './customer-friends'
import { customerInstruments } from './customer-instruments'
import { customerMoney } from './customer-money'
import { customerRewards } from './customer-rewards'
import { customerShared } from './customer-shared'
import { customerSupport } from './customer-support'

export const customer = {
    ...customerAccount,
    ...customerFriends,
    ...customerInstruments,
    ...customerMoney,
    ...customerRewards,
    ...customerShared,
    ...customerSupport,
} as const
