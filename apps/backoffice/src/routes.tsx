import { accessRoutes } from '@/routeGroups/access'
import { contentRoutes } from '@/routeGroups/content'
import { coreRoutes } from '@/routeGroups/core'
import { masterRoutes } from '@/routeGroups/master'
import { supportRoutes } from '@/routeGroups/support'
import { templatesRoutes } from '@/routeGroups/templates'

export const resourceRoutes = (
    <>
        {coreRoutes}
        {supportRoutes}
        {contentRoutes}
        {templatesRoutes}
        {accessRoutes}
        {masterRoutes}
    </>
)
