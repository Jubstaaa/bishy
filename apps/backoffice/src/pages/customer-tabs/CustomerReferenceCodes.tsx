import { useCustomer } from '@/pages/customers/useCustomer'
import { ReferenceCodeList } from '@/pages/referenceCodes/ReferenceCodeList'

export function CustomerReferenceCodes() {
    const { userId } = useCustomer()
    return <ReferenceCodeList scope={{ field: 'userId', value: userId }} />
}
