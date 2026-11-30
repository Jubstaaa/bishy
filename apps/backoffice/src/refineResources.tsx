import type { ResourceProps } from '@refinedev/core'

import { accessMenu } from '@/menuGroups/access'
import { appContentMenu } from '@/menuGroups/appContent'
import { contentMenu } from '@/menuGroups/content'
import { coreMenu } from '@/menuGroups/core'
import { imagesMenu } from '@/menuGroups/images'
import { ledgerMenu } from '@/menuGroups/ledger'
import { masterMenu } from '@/menuGroups/master'
import { supportMenu } from '@/menuGroups/support'
import { templatesMenu } from '@/menuGroups/templates'

export const refineResources: ResourceProps[] = [
    ...coreMenu,
    ...supportMenu,
    ...contentMenu,
    ...templatesMenu,
    ...accessMenu,
    ...masterMenu,
    ...ledgerMenu,
    ...appContentMenu,
    ...imagesMenu,
]
