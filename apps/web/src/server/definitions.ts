import {
    zCommonCreateContactModel,
    zCommonCreateVposApplyModel,
} from '@bishy/api/schemas'

import { contactFields } from '@/forms/contactFields'
import { vposFields } from '@/forms/vposFields'

export const contactSchema = zCommonCreateContactModel.extend(contactFields)

export const vposSchema = zCommonCreateVposApplyModel.extend(vposFields)
