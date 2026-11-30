import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CardTypeForm = lazyPage(
    () => import('@/pages/card-types/CardTypeForm'),
    'CardTypeForm'
)
const CardTypeList = lazyPage(
    () => import('@/pages/card-types/CardTypeList'),
    'CardTypeList'
)
const CardTypeShow = lazyPage(
    () => import('@/pages/card-types/CardTypeShow'),
    'CardTypeShow'
)
const OrganizationCategoryForm = lazyPage(
    () => import('@/pages/organization-categories/OrganizationCategoryForm'),
    'OrganizationCategoryForm'
)
const OrganizationCategoryList = lazyPage(
    () => import('@/pages/organization-categories/OrganizationCategoryList'),
    'OrganizationCategoryList'
)
const OrganizationCategoryShow = lazyPage(
    () => import('@/pages/organization-categories/OrganizationCategoryShow'),
    'OrganizationCategoryShow'
)
const OrganizationForm = lazyPage(
    () => import('@/pages/organizations/OrganizationForm'),
    'OrganizationForm'
)
const OrganizationList = lazyPage(
    () => import('@/pages/organizations/OrganizationList'),
    'OrganizationList'
)
const OrganizationShow = lazyPage(
    () => import('@/pages/organizations/OrganizationShow'),
    'OrganizationShow'
)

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
