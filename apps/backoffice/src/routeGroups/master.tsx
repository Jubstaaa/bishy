import { Route } from 'react-router'

import { BankBinForm } from '@/pages/bank-bins/BankBinForm'
import { BankBinList } from '@/pages/bank-bins/BankBinList'
import { BankBinShow } from '@/pages/bank-bins/BankBinShow'
import { BankForm } from '@/pages/banks/BankForm'
import { BankList } from '@/pages/banks/BankList'
import { BankShow } from '@/pages/banks/BankShow'
import { BrandForm } from '@/pages/brands/BrandForm'
import { BrandList } from '@/pages/brands/BrandList'
import { BrandShow } from '@/pages/brands/BrandShow'
import { ContractedBankAccountForm } from '@/pages/contracted-bank-accounts/ContractedBankAccountForm'
import { ContractedBankAccountList } from '@/pages/contracted-bank-accounts/ContractedBankAccountList'
import { ContractedBankAccountShow } from '@/pages/contracted-bank-accounts/ContractedBankAccountShow'
import { CorporateForm } from '@/pages/corporates/CorporateForm'
import { CorporateList } from '@/pages/corporates/CorporateList'
import { CorporateShow } from '@/pages/corporates/CorporateShow'

export const masterRoutes = (
    <>
        <Route path="/banks">
            <Route element={<BankList />} index />
            <Route element={<BankForm mode="create" />} path="create" />
            <Route element={<BankShow />} path="show/:id" />
            <Route element={<BankForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/bank-bins">
            <Route element={<BankBinList />} index />
            <Route element={<BankBinForm mode="create" />} path="create" />
            <Route element={<BankBinShow />} path="show/:id" />
            <Route element={<BankBinForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/contracted-bank-accounts">
            <Route element={<ContractedBankAccountList />} index />
            <Route
                element={<ContractedBankAccountForm mode="create" />}
                path="create"
            />
            <Route element={<ContractedBankAccountShow />} path="show/:id" />
            <Route
                element={<ContractedBankAccountForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/brands">
            <Route element={<BrandList />} index />
            <Route element={<BrandForm mode="create" />} path="create" />
            <Route element={<BrandShow />} path="show/:id" />
            <Route element={<BrandForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/corporates">
            <Route element={<CorporateList />} index />
            <Route element={<CorporateForm mode="create" />} path="create" />
            <Route element={<CorporateShow />} path="show/:id" />
            <Route element={<CorporateForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
