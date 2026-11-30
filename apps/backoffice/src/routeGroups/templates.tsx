import { Route } from 'react-router'

import { NotificationTemplateConfigForm } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigForm'
import { NotificationTemplateConfigList } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigList'
import { NotificationTemplateConfigShow } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigShow'
import { NotificationTemplateForm } from '@/pages/notificationTemplates/NotificationTemplateForm'
import { NotificationTemplateList } from '@/pages/notificationTemplates/NotificationTemplateList'
import { NotificationTemplateShow } from '@/pages/notificationTemplates/NotificationTemplateShow'
import { TemplateParameterForm } from '@/pages/templateParameters/TemplateParameterForm'
import { TemplateParameterList } from '@/pages/templateParameters/TemplateParameterList'
import { TemplateParameterShow } from '@/pages/templateParameters/TemplateParameterShow'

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
