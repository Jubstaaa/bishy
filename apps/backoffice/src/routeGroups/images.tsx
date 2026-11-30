import { Route } from 'react-router'

import { CardTypeForm } from '@/pages/cardTypes/CardTypeForm'
import { CardTypeList } from '@/pages/cardTypes/CardTypeList'
import { CardTypeShow } from '@/pages/cardTypes/CardTypeShow'
import { OrganizationCategoryForm } from '@/pages/organizationCategories/OrganizationCategoryForm'
import { OrganizationCategoryList } from '@/pages/organizationCategories/OrganizationCategoryList'
import { OrganizationCategoryShow } from '@/pages/organizationCategories/OrganizationCategoryShow'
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
