import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const BankBinForm = lazyPage(
    () => import('@/pages/bank-bins/BankBinForm'),
    'BankBinForm'
)
const BankBinList = lazyPage(
    () => import('@/pages/bank-bins/BankBinList'),
    'BankBinList'
)
const BankBinShow = lazyPage(
    () => import('@/pages/bank-bins/BankBinShow'),
    'BankBinShow'
)
const BankForm = lazyPage(() => import('@/pages/banks/BankForm'), 'BankForm')
const BankList = lazyPage(() => import('@/pages/banks/BankList'), 'BankList')
const BankShow = lazyPage(() => import('@/pages/banks/BankShow'), 'BankShow')
const BrandForm = lazyPage(
    () => import('@/pages/brands/BrandForm'),
    'BrandForm'
)
const BrandList = lazyPage(
    () => import('@/pages/brands/BrandList'),
    'BrandList'
)
const BrandShow = lazyPage(
    () => import('@/pages/brands/BrandShow'),
    'BrandShow'
)
const ContractedBankAccountForm = lazyPage(
    () => import('@/pages/contracted-bank-accounts/ContractedBankAccountForm'),
    'ContractedBankAccountForm'
)
const ContractedBankAccountList = lazyPage(
    () => import('@/pages/contracted-bank-accounts/ContractedBankAccountList'),
    'ContractedBankAccountList'
)
const ContractedBankAccountShow = lazyPage(
    () => import('@/pages/contracted-bank-accounts/ContractedBankAccountShow'),
    'ContractedBankAccountShow'
)
const CorporateForm = lazyPage(
    () => import('@/pages/corporates/CorporateForm'),
    'CorporateForm'
)
const CorporateList = lazyPage(
    () => import('@/pages/corporates/CorporateList'),
    'CorporateList'
)
const CorporateShow = lazyPage(
    () => import('@/pages/corporates/CorporateShow'),
    'CorporateShow'
)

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
