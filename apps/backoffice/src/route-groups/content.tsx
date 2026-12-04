import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const FaqForm = lazyPage(() => import('@/pages/faqs/faq-form'), 'FaqForm')
const FaqList = lazyPage(() => import('@/pages/faqs/faq-list'), 'FaqList')
const FaqShow = lazyPage(() => import('@/pages/faqs/faq-show'), 'FaqShow')
const FeedbackTemplateForm = lazyPage(
    () => import('@/pages/feedback-templates/feedback-template-form'),
    'FeedbackTemplateForm'
)
const FeedbackTemplateList = lazyPage(
    () => import('@/pages/feedback-templates/feedback-template-list'),
    'FeedbackTemplateList'
)
const FeedbackTemplateShow = lazyPage(
    () => import('@/pages/feedback-templates/feedback-template-show'),
    'FeedbackTemplateShow'
)
const SmsTemplateForm = lazyPage(
    () => import('@/pages/sms-templates/sms-template-form'),
    'SmsTemplateForm'
)
const SmsTemplateList = lazyPage(
    () => import('@/pages/sms-templates/sms-template-list'),
    'SmsTemplateList'
)
const SmsTemplateShow = lazyPage(
    () => import('@/pages/sms-templates/sms-template-show'),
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
