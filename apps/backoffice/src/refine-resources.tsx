import type { ResourceProps } from '@refinedev/core'

import { accessMenu } from '@/menu-groups/access'
import { appContentMenu } from '@/menu-groups/app-content'
import { bankingMenu } from '@/menu-groups/banking'
import { coreMenu } from '@/menu-groups/core'
import { customersMenu } from '@/menu-groups/customers'
import { messagingMenu } from '@/menu-groups/messaging'
import { reportsMenu } from '@/menu-groups/reports'
import { storeMenu } from '@/menu-groups/store'
import { supportMenu } from '@/menu-groups/support'

export const refineResources: ResourceProps[] = [
    ...coreMenu,
    ...customersMenu,
    ...supportMenu,
    ...messagingMenu,
    ...appContentMenu,
    ...storeMenu,
    ...bankingMenu,
    ...reportsMenu,
    ...accessMenu,
]
