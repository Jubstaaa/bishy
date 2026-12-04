import { defineResources } from '@bishy/dashboard'

import { accessResources } from '@/resource-groups/access'
import { appContentResources } from '@/resource-groups/app-content'
import { campaignsResources } from '@/resource-groups/campaigns'
import { contentResources } from '@/resource-groups/content'
import { coreResources } from '@/resource-groups/core'
import { customerTabsResources } from '@/resource-groups/customer-tabs'
import { imagesResources } from '@/resource-groups/images'
import { ledgerResources } from '@/resource-groups/ledger'
import { masterResources } from '@/resource-groups/master'
import { reportsResources } from '@/resource-groups/reports'
import { supportResources } from '@/resource-groups/support'
import { templatesResources } from '@/resource-groups/templates'

export const resources = defineResources({
    ...coreResources,
    ...customerTabsResources,
    ...supportResources,
    ...contentResources,
    ...templatesResources,
    ...accessResources,
    ...masterResources,
    ...ledgerResources,
    ...appContentResources,
    ...imagesResources,
    ...reportsResources,
    ...campaignsResources,
})
