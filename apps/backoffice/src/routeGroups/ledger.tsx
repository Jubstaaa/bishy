import { Route } from 'react-router'

import { TransactionShow } from '@/pages/transactions/TransactionShow'

export const ledgerRoutes = (
    <>
        <Route path="/transactions">
            <Route element={<TransactionShow />} path="show/:id" />
        </Route>
    </>
)
