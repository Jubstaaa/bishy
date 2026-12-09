import { about } from './about'
import { auth } from './auth'
import { backoffice } from './backoffice'
import { cashback } from './cashback'
import { common } from './common'
import { customer } from './customer'
import { dashboard } from './dashboard'
import { errors } from './errors'
import { home } from './home'
import { merchant } from './merchant'
import { mocks } from './mocks'
import { payLink } from './pay-link'
import {
    card,
    consent,
    contact,
    faq,
    fees,
    footer,
    hakem,
    meta,
    nav,
    notFound,
} from './site'
import { vpos } from './vpos'

export const en = {
    about,
    auth,
    backoffice,
    card,
    cashback,
    common,
    consent,
    contact,
    customer,
    dashboard,
    errors,
    faq,
    fees,
    footer,
    hakem,
    home,
    merchant,
    meta,
    mocks,
    nav,
    notFound,
    payLink,
    vpos,
} as const
