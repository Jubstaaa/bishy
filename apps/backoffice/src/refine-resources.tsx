import type { ResourceProps } from '@refinedev/core'

import { accessMenu } from '@/menu-groups/access'
import { appContentMenu } from '@/menu-groups/app-content'
import { campaignsMenu } from '@/menu-groups/campaigns'
import { contentMenu } from '@/menu-groups/content'
import { coreMenu } from '@/menu-groups/core'
import { customersMenu } from '@/menu-groups/customers'
import { imagesMenu } from '@/menu-groups/images'
import { ledgerMenu } from '@/menu-groups/ledger'
import { masterMenu } from '@/menu-groups/master'
import { reportsMenu } from '@/menu-groups/reports'
import { supportMenu } from '@/menu-groups/support'
import { templatesMenu } from '@/menu-groups/templates'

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
