import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const NotificationTemplateConfigForm = lazyPage(
    () =>
        import('@/pages/notification-template-configs/NotificationTemplateConfigForm'),
    'NotificationTemplateConfigForm'
)
const NotificationTemplateConfigList = lazyPage(
    () =>
        import('@/pages/notification-template-configs/NotificationTemplateConfigList'),
    'NotificationTemplateConfigList'
)
const NotificationTemplateConfigShow = lazyPage(
    () =>
        import('@/pages/notification-template-configs/NotificationTemplateConfigShow'),
    'NotificationTemplateConfigShow'
)
const NotificationTemplateForm = lazyPage(
    () => import('@/pages/notification-templates/NotificationTemplateForm'),
    'NotificationTemplateForm'
)
const NotificationTemplateList = lazyPage(
    () => import('@/pages/notification-templates/NotificationTemplateList'),
    'NotificationTemplateList'
)
const NotificationTemplateShow = lazyPage(
    () => import('@/pages/notification-templates/NotificationTemplateShow'),
    'NotificationTemplateShow'
)
const TemplateParameterForm = lazyPage(
    () => import('@/pages/template-parameters/TemplateParameterForm'),
    'TemplateParameterForm'
)
const TemplateParameterList = lazyPage(
    () => import('@/pages/template-parameters/TemplateParameterList'),
    'TemplateParameterList'
)
const TemplateParameterShow = lazyPage(
    () => import('@/pages/template-parameters/TemplateParameterShow'),
    'TemplateParameterShow'
)

export const templatesRoutes = (
    <>
        <Route path="/template-parameters">
            <Route element={<TemplateParameterList />} index />
            <Route
                element={<TemplateParameterForm mode="create" />}
                path="create"
            />
            <Route element={<TemplateParameterShow />} path="show/:id" />
            <Route
                element={<TemplateParameterForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/notification-template-configs">
            <Route element={<NotificationTemplateConfigList />} index />
            <Route
                element={<NotificationTemplateConfigForm mode="create" />}
                path="create"
            />
            <Route
                element={<NotificationTemplateConfigShow />}
                path="show/:id"
            />
            <Route
                element={<NotificationTemplateConfigForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/notification-templates">
            <Route element={<NotificationTemplateList />} index />
            <Route
                element={<NotificationTemplateForm mode="create" />}
                path="create"
            />
            <Route element={<NotificationTemplateShow />} path="show/:id" />
            <Route
                element={<NotificationTemplateForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
    </>
)
