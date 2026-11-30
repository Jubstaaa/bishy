import { Route } from 'react-router'

import { NotificationTemplateConfigForm } from '@/pages/notification-template-configs/NotificationTemplateConfigForm'
import { NotificationTemplateConfigList } from '@/pages/notification-template-configs/NotificationTemplateConfigList'
import { NotificationTemplateConfigShow } from '@/pages/notification-template-configs/NotificationTemplateConfigShow'
import { NotificationTemplateForm } from '@/pages/notification-templates/NotificationTemplateForm'
import { NotificationTemplateList } from '@/pages/notification-templates/NotificationTemplateList'
import { NotificationTemplateShow } from '@/pages/notification-templates/NotificationTemplateShow'
import { TemplateParameterForm } from '@/pages/template-parameters/TemplateParameterForm'
import { TemplateParameterList } from '@/pages/template-parameters/TemplateParameterList'
import { TemplateParameterShow } from '@/pages/template-parameters/TemplateParameterShow'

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
