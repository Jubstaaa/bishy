import { CURRENCY_TYPE, useAccounts } from '@/accounts'

export function usePointAccount() {
    const accounts = useAccounts()
    return {
        ...accounts,
        pointAccount: accounts.created.find(
            ({ currency }) => currency.type === CURRENCY_TYPE.point
        ),
    }
}
