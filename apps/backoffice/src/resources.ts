import { defineResources } from '@bishy/dashboard'

import { accessResources } from '@/resourceGroups/access'
import { appContentResources } from '@/resourceGroups/appContent'
import { campaignsResources } from '@/resourceGroups/campaigns'
import { contentResources } from '@/resourceGroups/content'
import { coreResources } from '@/resourceGroups/core'
import { customerTabsResources } from '@/resourceGroups/customerTabs'
import { imagesResources } from '@/resourceGroups/images'
import { ledgerResources } from '@/resourceGroups/ledger'
import { masterResources } from '@/resourceGroups/master'
import { reportsResources } from '@/resourceGroups/reports'
import { supportResources } from '@/resourceGroups/support'
import { templatesResources } from '@/resourceGroups/templates'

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
