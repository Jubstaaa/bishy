import { Route } from 'react-router'

import { CardTypeForm } from '@/pages/card-types/CardTypeForm'
import { CardTypeList } from '@/pages/card-types/CardTypeList'
import { CardTypeShow } from '@/pages/card-types/CardTypeShow'
import { OrganizationCategoryForm } from '@/pages/organization-categories/OrganizationCategoryForm'
import { OrganizationCategoryList } from '@/pages/organization-categories/OrganizationCategoryList'
import { OrganizationCategoryShow } from '@/pages/organization-categories/OrganizationCategoryShow'
import { OrganizationForm } from '@/pages/organizations/OrganizationForm'
import { OrganizationList } from '@/pages/organizations/OrganizationList'
import { OrganizationShow } from '@/pages/organizations/OrganizationShow'

export const imagesRoutes = (
    <>
        <Route path="/organization-categories">
            <Route element={<OrganizationCategoryList />} index />
            <Route
                element={<OrganizationCategoryForm mode="create" />}
                path="create"
            />
            <Route element={<OrganizationCategoryShow />} path="show/:id" />
            <Route
                element={<OrganizationCategoryForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/organizations">
            <Route element={<OrganizationList />} index />
            <Route element={<OrganizationForm mode="create" />} path="create" />
            <Route element={<OrganizationShow />} path="show/:id" />
            <Route element={<OrganizationForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/card-types">
            <Route element={<CardTypeList />} index />
            <Route element={<CardTypeForm mode="create" />} path="create" />
            <Route element={<CardTypeShow />} path="show/:id" />
            <Route element={<CardTypeForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
