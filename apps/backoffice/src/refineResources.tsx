import type { ResourceProps } from '@refinedev/core'

import { accessMenu } from '@/menuGroups/access'
import { contentMenu } from '@/menuGroups/content'
import { coreMenu } from '@/menuGroups/core'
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
]
