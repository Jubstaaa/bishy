import {
    zCommonCreateContactModel,
    zCommonCreateVposApplyModel,
} from '@bishy/api/schemas'
import { z } from 'zod'

import { contactFields, PHONE, text } from '@/forms/contactFields'

const TAX_NUMBER = /^\d{10,11}$/

export const contactSchema = zCommonCreateContactModel.extend(contactFields)

export const vposSchema = zCommonCreateVposApplyModel.extend({
    address: text(5, 500),
    averageSales: text(1, 50),
    balanceTransferDay: z.int().min(0).max(365),
    companyIndustry: text(2, 100),
    companyName: text(2, 150),
    dailySalesVolume: text(1, 50),
    email: z.email().max(254),
    fullName: text(2, 100),
    isUsingVpos: z.boolean(),
    minMaxProductPrice: text(1, 50),
    monthlySalesVolume: text(1, 50),
    phone: z.string().trim().regex(PHONE),
    providerCompany: text(1, 100).nullish(),
    taxNumber: z.string().trim().regex(TAX_NUMBER),
    vposRate: z.number().min(0).max(100),
    website: z.url().max(300),
})
