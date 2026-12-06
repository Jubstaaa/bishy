import type {
    zEmployeeCreateCashbackModel,
    zEmployeeUpdateCashbackModel,
} from '@bishy/api/schemas'
import type { z } from 'zod'

export type CashbackValues = z.infer<typeof zEmployeeCreateCashbackModel> &
    z.infer<typeof zEmployeeUpdateCashbackModel>
