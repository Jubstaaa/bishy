import { AccountList } from '@/pages/accounts/account-list'
import { useCustomer } from '@/pages/customers/use-customer'

export function CustomerAccounts() {
    const { userId } = useCustomer()
    return <AccountList scope={{ field: 'userId', value: userId }} />
}
