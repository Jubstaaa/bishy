import { auth } from './auth'
import { common } from './common'
import { dashboard } from './dashboard'
import { errors } from './errors'

export const shared = { auth, common, dashboard, errors } as const
