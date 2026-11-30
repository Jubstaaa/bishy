import { Route } from 'react-router'

import { CustomerAccounts } from '@/pages/customer-tabs/CustomerAccounts'
import { CustomerAuthorizationAttempts } from '@/pages/customer-tabs/CustomerAuthorizationAttempts'
import { CustomerBankAccounts } from '@/pages/customer-tabs/CustomerBankAccounts'
import { CustomerCards } from '@/pages/customer-tabs/CustomerCards'
import { CustomerFeedbacks } from '@/pages/customer-tabs/CustomerFeedbacks'
import { CustomerNoteCreate } from '@/pages/customer-tabs/CustomerNoteCreate'
import { CustomerNotes } from '@/pages/customer-tabs/CustomerNotes'
import { CustomerNotifications } from '@/pages/customer-tabs/CustomerNotifications'
import { CustomerReferenceCodes } from '@/pages/customer-tabs/CustomerReferenceCodes'
import { CustomerSms } from '@/pages/customer-tabs/CustomerSms'
import { CustomerWheelSpins } from '@/pages/customer-tabs/CustomerWheelSpins'
import { CustomerEdit } from '@/pages/customers/CustomerEdit'
import { CustomerGeneral } from '@/pages/customers/CustomerGeneral'
import { CustomerLayout } from '@/pages/customers/CustomerLayout'
import { CustomerList } from '@/pages/customers/CustomerList'
import { CustomerPermissions } from '@/pages/customers/CustomerPermissions'
import { NotificationCreate } from '@/pages/messaging/NotificationCreate'
import { SmsCreate } from '@/pages/messaging/SmsCreate'
import { UncompletedCustomerList } from '@/pages/uncompleted-customers/UncompletedCustomerList'
import { UncompletedCustomerShow } from '@/pages/uncompleted-customers/UncompletedCustomerShow'
import { UncompletedNoteCreate } from '@/pages/uncompleted-customers/UncompletedNoteCreate'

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
