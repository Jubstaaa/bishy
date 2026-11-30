import { Route } from 'react-router'

import { AccountList } from '@/pages/accounts/AccountList'
import { AccountShow } from '@/pages/accounts/AccountShow'
import { CallRequestEdit } from '@/pages/callRequests/CallRequestEdit'
import { CallRequestList } from '@/pages/callRequests/CallRequestList'
import { CallRequestShow } from '@/pages/callRequests/CallRequestShow'
import { ContactList } from '@/pages/contacts/ContactList'
import { ContactShow } from '@/pages/contacts/ContactShow'
import { CustomerEdit } from '@/pages/customers/CustomerEdit'
import { CustomerList } from '@/pages/customers/CustomerList'
import { CustomerShow } from '@/pages/customers/CustomerShow'
import { DashboardPage } from '@/pages/DashboardPage'
import { EmployeeForm } from '@/pages/employees/EmployeeForm'
import { EmployeeList } from '@/pages/employees/EmployeeList'
import { EmployeeShow } from '@/pages/employees/EmployeeShow'
import { FaqForm } from '@/pages/faqs/FaqForm'
import { FaqList } from '@/pages/faqs/FaqList'
import { FaqShow } from '@/pages/faqs/FaqShow'
import { FeedbackEdit } from '@/pages/feedbacks/FeedbackEdit'
import { FeedbackList } from '@/pages/feedbacks/FeedbackList'
import { FeedbackShow } from '@/pages/feedbacks/FeedbackShow'
import { FeedbackTemplateForm } from '@/pages/feedbackTemplates/FeedbackTemplateForm'
import { FeedbackTemplateList } from '@/pages/feedbackTemplates/FeedbackTemplateList'
import { FeedbackTemplateShow } from '@/pages/feedbackTemplates/FeedbackTemplateShow'
import { NotificationTemplateConfigForm } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigForm'
import { NotificationTemplateConfigList } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigList'
import { NotificationTemplateConfigShow } from '@/pages/notificationTemplateConfigs/NotificationTemplateConfigShow'
import { NotificationTemplateForm } from '@/pages/notificationTemplates/NotificationTemplateForm'
import { NotificationTemplateList } from '@/pages/notificationTemplates/NotificationTemplateList'
import { NotificationTemplateShow } from '@/pages/notificationTemplates/NotificationTemplateShow'
import { ReferenceCodeCreate } from '@/pages/referenceCodes/ReferenceCodeCreate'
import { ReferenceCodeEdit } from '@/pages/referenceCodes/ReferenceCodeEdit'
import { ReferenceCodeList } from '@/pages/referenceCodes/ReferenceCodeList'
import { ReferenceCodeShow } from '@/pages/referenceCodes/ReferenceCodeShow'
import { RoleForm } from '@/pages/roles/RoleForm'
import { RoleList } from '@/pages/roles/RoleList'
import { RoleShow } from '@/pages/roles/RoleShow'
import { SmsTemplateForm } from '@/pages/smsTemplates/SmsTemplateForm'
import { SmsTemplateList } from '@/pages/smsTemplates/SmsTemplateList'
import { SmsTemplateShow } from '@/pages/smsTemplates/SmsTemplateShow'
import { TemplateParameterForm } from '@/pages/templateParameters/TemplateParameterForm'
import { TemplateParameterList } from '@/pages/templateParameters/TemplateParameterList'
import { TemplateParameterShow } from '@/pages/templateParameters/TemplateParameterShow'
import { VposApplyList } from '@/pages/vposApplies/VposApplyList'
import { VposApplyShow } from '@/pages/vposApplies/VposApplyShow'

export const resourceRoutes = (
    <>
        <Route element={<DashboardPage />} index />
        <Route path="/customers">
            <Route element={<CustomerList />} index />
            <Route element={<CustomerShow />} path="show/:id" />
            <Route element={<CustomerEdit />} path="edit/:id" />
        </Route>
        <Route path="/accounts">
            <Route element={<AccountList />} index />
            <Route element={<AccountShow />} path="show/:id" />
        </Route>
        <Route path="/reference-codes">
            <Route element={<ReferenceCodeList />} index />
            <Route element={<ReferenceCodeCreate />} path="create" />
            <Route element={<ReferenceCodeShow />} path="show/:id" />
            <Route element={<ReferenceCodeEdit />} path="edit/:id" />
        </Route>
        <Route path="/feedbacks">
            <Route element={<FeedbackList />} index />
            <Route element={<FeedbackShow />} path="show/:id" />
            <Route element={<FeedbackEdit />} path="edit/:id" />
        </Route>
        <Route path="/call-requests">
            <Route element={<CallRequestList />} index />
            <Route element={<CallRequestShow />} path="show/:id" />
            <Route element={<CallRequestEdit />} path="edit/:id" />
        </Route>
        <Route path="/contacts">
            <Route element={<ContactList />} index />
            <Route element={<ContactShow />} path="show/:id" />
        </Route>
        <Route path="/vpos-applies">
            <Route element={<VposApplyList />} index />
            <Route element={<VposApplyShow />} path="show/:id" />
        </Route>
        <Route path="/faqs">
            <Route element={<FaqList />} index />
            <Route element={<FaqForm mode="create" />} path="create" />
            <Route element={<FaqShow />} path="show/:id" />
            <Route element={<FaqForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/sms-templates">
            <Route element={<SmsTemplateList />} index />
            <Route element={<SmsTemplateForm mode="create" />} path="create" />
            <Route element={<SmsTemplateShow />} path="show/:id" />
            <Route element={<SmsTemplateForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/feedback-templates">
            <Route element={<FeedbackTemplateList />} index />
            <Route
                element={<FeedbackTemplateForm mode="create" />}
                path="create"
            />
            <Route element={<FeedbackTemplateShow />} path="show/:id" />
            <Route
                element={<FeedbackTemplateForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/employees">
            <Route element={<EmployeeList />} index />
            <Route element={<EmployeeForm mode="create" />} path="create" />
            <Route element={<EmployeeShow />} path="show/:id" />
            <Route element={<EmployeeForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/roles">
            <Route element={<RoleList />} index />
            <Route element={<RoleForm mode="create" />} path="create" />
            <Route element={<RoleShow />} path="show/:id" />
            <Route element={<RoleForm mode="edit" />} path="edit/:id" />
        </Route>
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
