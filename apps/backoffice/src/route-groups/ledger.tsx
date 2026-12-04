import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const TransactionShow = lazyPage(
    () => import('@/pages/transactions/transaction-show'),
    'TransactionShow'
)

export const ledgerRoutes = (
    <>
        <Route path="/transactions">
            <Route element={<TransactionShow />} path="show/:id" />
        </Route>
    </>
)
