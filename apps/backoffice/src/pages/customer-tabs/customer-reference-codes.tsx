import { useCustomer } from '@/pages/customers/use-customer'
import { ReferenceCodeList } from '@/pages/reference-codes/reference-code-list'

export function CustomerReferenceCodes() {
    const { userId } = useCustomer()
    return <ReferenceCodeList scope={{ field: 'userId', value: userId }} />
}
