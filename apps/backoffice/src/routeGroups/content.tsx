import { Route } from 'react-router'

import { FaqForm } from '@/pages/faqs/FaqForm'
import { FaqList } from '@/pages/faqs/FaqList'
import { FaqShow } from '@/pages/faqs/FaqShow'
import { FeedbackTemplateForm } from '@/pages/feedbackTemplates/FeedbackTemplateForm'
import { FeedbackTemplateList } from '@/pages/feedbackTemplates/FeedbackTemplateList'
import { FeedbackTemplateShow } from '@/pages/feedbackTemplates/FeedbackTemplateShow'
import { SmsTemplateForm } from '@/pages/smsTemplates/SmsTemplateForm'
import { SmsTemplateList } from '@/pages/smsTemplates/SmsTemplateList'
import { SmsTemplateShow } from '@/pages/smsTemplates/SmsTemplateShow'

export const contentRoutes = (
    <>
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
    </>
)
