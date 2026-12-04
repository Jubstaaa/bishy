import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CardTypeForm = lazyPage(
    () => import('@/pages/card-types/card-type-form'),
    'CardTypeForm'
)
const CardTypeList = lazyPage(
    () => import('@/pages/card-types/card-type-list'),
    'CardTypeList'
)
const CardTypeShow = lazyPage(
    () => import('@/pages/card-types/card-type-show'),
    'CardTypeShow'
)
const OrganizationCategoryForm = lazyPage(
    () => import('@/pages/organization-categories/organization-category-form'),
    'OrganizationCategoryForm'
)
const OrganizationCategoryList = lazyPage(
    () => import('@/pages/organization-categories/organization-category-list'),
    'OrganizationCategoryList'
)
const OrganizationCategoryShow = lazyPage(
    () => import('@/pages/organization-categories/organization-category-show'),
    'OrganizationCategoryShow'
)
const OrganizationForm = lazyPage(
    () => import('@/pages/organizations/organization-form'),
    'OrganizationForm'
)
const OrganizationList = lazyPage(
    () => import('@/pages/organizations/organization-list'),
    'OrganizationList'
)
const OrganizationShow = lazyPage(
    () => import('@/pages/organizations/organization-show'),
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
