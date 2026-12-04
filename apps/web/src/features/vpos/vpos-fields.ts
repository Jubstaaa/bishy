import { INVALID, phone, text } from '@/features/contact/contact-fields'
import { z } from '@/features/forms/zod'

const TAX_NUMBER = /^\d{10,11}$/

const vposFields = {
    address: text(5, 500),
    averageSales: text(1, 50),
    balanceTransferDay: z.int().min(1).max(30),
    companyIndustry: text(2, 100),
    companyName: text(2, 150),
    dailySalesVolume: text(1, 50),
    email: z.email(INVALID).max(254),
    fullName: text(2, 100),
    isUsingVpos: z.boolean(),
    minMaxProductPrice: text(1, 50),
    monthlySalesVolume: text(1, 50),
    phone,
    providerCompany: text(1, 100).nullish(),
    taxNumber: z.string().trim().regex(TAX_NUMBER, INVALID),
    vposRate: z.number().min(0).max(100),
    website: z.url(INVALID).max(300),
}

export const vposFormSchema = z.object(vposFields)
