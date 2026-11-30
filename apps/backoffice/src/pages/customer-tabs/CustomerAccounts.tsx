import { AccountList } from '@/pages/accounts/AccountList'
import { useCustomer } from '@/pages/customers/useCustomer'

export function CustomerAccounts() {
    const { userId } = useCustomer()
    return <AccountList scope={{ field: 'userId', value: userId }} />
}
