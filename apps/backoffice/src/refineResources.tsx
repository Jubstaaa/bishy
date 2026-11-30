import type { ResourceProps } from '@refinedev/core'

import { accessMenu } from '@/menuGroups/access'
import { appContentMenu } from '@/menuGroups/appContent'
import { campaignsMenu } from '@/menuGroups/campaigns'
import { contentMenu } from '@/menuGroups/content'
import { coreMenu } from '@/menuGroups/core'
import { customersMenu } from '@/menuGroups/customers'
import { imagesMenu } from '@/menuGroups/images'
import { ledgerMenu } from '@/menuGroups/ledger'
import { masterMenu } from '@/menuGroups/master'
import { reportsMenu } from '@/menuGroups/reports'
import { supportMenu } from '@/menuGroups/support'
import { templatesMenu } from '@/menuGroups/templates'

export const refineResources: ResourceProps[] = [
    ...coreMenu,
    ...customersMenu,
    ...supportMenu,
    ...contentMenu,
    ...templatesMenu,
    ...accessMenu,
    ...masterMenu,
    ...ledgerMenu,
    ...appContentMenu,
    ...imagesMenu,
    ...reportsMenu,
    ...campaignsMenu,
]
