import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CustomerAccounts = lazyPage(
    () => import('@/pages/customer-tabs/CustomerAccounts'),
    'CustomerAccounts'
)
const CustomerAuthorizationAttempts = lazyPage(
    () => import('@/pages/customer-tabs/CustomerAuthorizationAttempts'),
    'CustomerAuthorizationAttempts'
)
const CustomerBankAccounts = lazyPage(
    () => import('@/pages/customer-tabs/CustomerBankAccounts'),
    'CustomerBankAccounts'
)
const CustomerCards = lazyPage(
    () => import('@/pages/customer-tabs/CustomerCards'),
    'CustomerCards'
)
const CustomerFeedbacks = lazyPage(
    () => import('@/pages/customer-tabs/CustomerFeedbacks'),
    'CustomerFeedbacks'
)
const CustomerNoteCreate = lazyPage(
    () => import('@/pages/customer-tabs/CustomerNoteCreate'),
    'CustomerNoteCreate'
)
const CustomerNotes = lazyPage(
    () => import('@/pages/customer-tabs/CustomerNotes'),
    'CustomerNotes'
)
const CustomerNotifications = lazyPage(
    () => import('@/pages/customer-tabs/CustomerNotifications'),
    'CustomerNotifications'
)
const CustomerReferenceCodes = lazyPage(
    () => import('@/pages/customer-tabs/CustomerReferenceCodes'),
    'CustomerReferenceCodes'
)
const CustomerSms = lazyPage(
    () => import('@/pages/customer-tabs/CustomerSms'),
    'CustomerSms'
)
const CustomerWheelSpins = lazyPage(
    () => import('@/pages/customer-tabs/CustomerWheelSpins'),
    'CustomerWheelSpins'
)
const CustomerEdit = lazyPage(
    () => import('@/pages/customers/CustomerEdit'),
    'CustomerEdit'
)
const CustomerGeneral = lazyPage(
    () => import('@/pages/customers/CustomerGeneral'),
    'CustomerGeneral'
)
const CustomerLayout = lazyPage(
    () => import('@/pages/customers/CustomerLayout'),
    'CustomerLayout'
)
const CustomerList = lazyPage(
    () => import('@/pages/customers/CustomerList'),
    'CustomerList'
)
const CustomerPermissions = lazyPage(
    () => import('@/pages/customers/CustomerPermissions'),
    'CustomerPermissions'
)
const NotificationCreate = lazyPage(
    () => import('@/pages/messaging/NotificationCreate'),
    'NotificationCreate'
)
const SmsCreate = lazyPage(
    () => import('@/pages/messaging/SmsCreate'),
    'SmsCreate'
)
const UncompletedCustomerList = lazyPage(
    () => import('@/pages/uncompleted-customers/UncompletedCustomerList'),
    'UncompletedCustomerList'
)
const UncompletedCustomerShow = lazyPage(
    () => import('@/pages/uncompleted-customers/UncompletedCustomerShow'),
    'UncompletedCustomerShow'
)
const UncompletedNoteCreate = lazyPage(
    () => import('@/pages/uncompleted-customers/UncompletedNoteCreate'),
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
