import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const FaqForm = lazyPage(() => import('@/pages/faqs/FaqForm'), 'FaqForm')
const FaqList = lazyPage(() => import('@/pages/faqs/FaqList'), 'FaqList')
const FaqShow = lazyPage(() => import('@/pages/faqs/FaqShow'), 'FaqShow')
const FeedbackTemplateForm = lazyPage(
    () => import('@/pages/feedbackTemplates/FeedbackTemplateForm'),
    'FeedbackTemplateForm'
)
const FeedbackTemplateList = lazyPage(
    () => import('@/pages/feedbackTemplates/FeedbackTemplateList'),
    'FeedbackTemplateList'
)
const FeedbackTemplateShow = lazyPage(
    () => import('@/pages/feedbackTemplates/FeedbackTemplateShow'),
    'FeedbackTemplateShow'
)
const SmsTemplateForm = lazyPage(
    () => import('@/pages/smsTemplates/SmsTemplateForm'),
    'SmsTemplateForm'
)
const SmsTemplateList = lazyPage(
    () => import('@/pages/smsTemplates/SmsTemplateList'),
    'SmsTemplateList'
)
const SmsTemplateShow = lazyPage(
    () => import('@/pages/smsTemplates/SmsTemplateShow'),
    'SmsTemplateShow'
)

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
