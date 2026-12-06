import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CustomerAccounts = lazyPage(
    () => import('@/pages/customer-tabs/customer-accounts'),
    'CustomerAccounts'
)
const CustomerAuthorizationAttempts = lazyPage(
    () => import('@/pages/customer-tabs/customer-authorization-attempts'),
    'CustomerAuthorizationAttempts'
)
const CustomerBankAccounts = lazyPage(
    () => import('@/pages/customer-tabs/customer-bank-accounts'),
    'CustomerBankAccounts'
)
const CustomerCards = lazyPage(
    () => import('@/pages/customer-tabs/customer-cards'),
    'CustomerCards'
)
const CustomerFeedbacks = lazyPage(
    () => import('@/pages/customer-tabs/customer-feedbacks'),
    'CustomerFeedbacks'
)
const CustomerNoteCreate = lazyPage(
    () => import('@/pages/customer-tabs/customer-note-create'),
    'CustomerNoteCreate'
)
const CustomerPurchaseHistories = lazyPage(
    () => import('@/pages/customer-tabs/customer-purchase-histories'),
    'CustomerPurchaseHistories'
)
const CustomerNotes = lazyPage(
    () => import('@/pages/customer-tabs/customer-notes'),
    'CustomerNotes'
)
const CustomerNotifications = lazyPage(
    () => import('@/pages/customer-tabs/customer-notifications'),
    'CustomerNotifications'
)
const CustomerReferenceCodes = lazyPage(
    () => import('@/pages/customer-tabs/customer-reference-codes'),
    'CustomerReferenceCodes'
)
const CustomerSms = lazyPage(
    () => import('@/pages/customer-tabs/customer-sms'),
    'CustomerSms'
)
const CustomerWheelSpins = lazyPage(
    () => import('@/pages/customer-tabs/customer-wheel-spins'),
    'CustomerWheelSpins'
)
const CustomerEdit = lazyPage(
    () => import('@/pages/customers/customer-edit'),
    'CustomerEdit'
)
const CustomerGeneral = lazyPage(
    () => import('@/pages/customers/customer-general'),
    'CustomerGeneral'
)
const CustomerLayout = lazyPage(
    () => import('@/pages/customers/customer-layout'),
    'CustomerLayout'
)
const CustomerList = lazyPage(
    () => import('@/pages/customers/customer-list'),
    'CustomerList'
)
const CustomerPermissions = lazyPage(
    () => import('@/pages/customers/customer-permissions'),
    'CustomerPermissions'
)
const NotificationCreate = lazyPage(
    () => import('@/pages/messaging/notification-create'),
    'NotificationCreate'
)
const SmsCreate = lazyPage(
    () => import('@/pages/messaging/sms-create'),
    'SmsCreate'
)
const UncompletedCustomerList = lazyPage(
    () => import('@/pages/uncompleted-customers/uncompleted-customer-list'),
    'UncompletedCustomerList'
)
const UncompletedCustomerShow = lazyPage(
    () => import('@/pages/uncompleted-customers/uncompleted-customer-show'),
    'UncompletedCustomerShow'
)
const UncompletedNoteCreate = lazyPage(
    () => import('@/pages/uncompleted-customers/uncompleted-note-create'),
    'UncompletedNoteCreate'
)

export const customerRoutes = (
    <>
        <Route path="/customers">
            <Route element={<CustomerList />} index />
            <Route element={<CustomerLayout />} path="show/:id">
                <Route element={<CustomerGeneral />} index />
                <Route element={<CustomerPermissions />} path="permissions" />
                <Route element={<CustomerAccounts />} path="accounts" />
                <Route
                    element={<CustomerBankAccounts />}
                    path="bank-accounts"
                />
                <Route element={<CustomerCards />} path="cards" />
                <Route element={<CustomerWheelSpins />} path="wheel" />
                <Route element={<CustomerFeedbacks />} path="feedbacks" />
                <Route element={<CustomerNotes />} path="notes" />
                <Route element={<CustomerNoteCreate />} path="notes/create" />
                <Route
                    element={<CustomerPurchaseHistories />}
                    path="purchases"
                />
                <Route element={<CustomerSms />} path="sms" />
                <Route element={<SmsCreate />} path="sms/create" />
                <Route
                    element={<CustomerNotifications />}
                    path="notifications"
                />
                <Route
                    element={<NotificationCreate />}
                    path="notifications/create"
                />
                <Route
                    element={<CustomerAuthorizationAttempts />}
                    path="logins"
                />
                <Route
                    element={<CustomerReferenceCodes />}
                    path="reference-codes"
                />
            </Route>
            <Route element={<CustomerEdit />} path="edit/:id" />
        </Route>
        <Route path="/uncompleted-customers">
            <Route element={<UncompletedCustomerList />} index />
            <Route element={<UncompletedCustomerShow />} path="show/:id" />
            <Route
                element={<UncompletedNoteCreate />}
                path="show/:id/notes/create"
            />
        </Route>
    </>
)
