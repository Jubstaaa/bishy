import type { EmployeeGetCustomerByIdViewModel } from '@bishy/api'

import { useOutletContext } from 'react-router'

export function useCustomer(): EmployeeGetCustomerByIdViewModel {
    return useOutletContext<EmployeeGetCustomerByIdViewModel>()
}
