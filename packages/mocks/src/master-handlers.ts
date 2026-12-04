import type { HttpHandler } from 'msw'

import type { Guarded, Path } from './helpers'
import type { MockApiState } from './state'

import { collectionHandlers, contains } from './collection'
import {
    sampleBank,
    sampleBin,
    sampleBrand,
    sampleContractedAccount,
    sampleCorporate,
} from './master-fixtures'

const ALL_OPERATIONS = ['create', 'remove', 'update'] as const

interface Created {
    createDate?: string
}

export function bankHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        ...collectionHandlers(
            {
                ...common,
                build: (body: Created, id) => ({
                    ...sampleBank,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.banks = rows),
                matches: (row, query) =>
                    contains(row.name, query.get('NameQuery')) &&
                    contains(row.code, query.get('CodeQuery')),
                route: '/Employee/Banks',
                rows: () => state.banks,
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: { bankId: string }, id) => ({
                    ...sampleBin,
                    ...body,
                    ...fresh(id),
                    bank:
                        state.banks.find(bank => bank.id === body.bankId) ??
                        sampleBank,
                }),
                commit: rows => (state.bankBins = rows),
                matches: (row, query) =>
                    contains(row.bin, query.get('BinQuery')),
                route: '/Employee/BankBins',
                rows: () => state.bankBins,
                toListItem: row => ({
                    ...row,
                    bankCode: row.bank.code,
                    bankName: row.bank.name,
                    darkBankImageUrl: row.bank.darkImageUrl,
                    lightBankImageUrl: row.bank.lightImageUrl,
                }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: Created, id) => ({
                    ...sampleContractedAccount,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.contractedBankAccounts = rows),
                matches: (row, query) =>
                    contains(row.iban, query.get('IbanQuery')) &&
                    contains(
                        row.accountHolder,
                        query.get('AccountHolderQuery')
                    ),
                route: '/Employee/ContractedBankAccounts',
                rows: () => state.contractedBankAccounts,
            },
            ALL_OPERATIONS
        ),
    ]
}

export function partyHandlers(
    path: Path,
    guarded: Guarded,
    state: MockApiState
): HttpHandler[] {
    const common = { guarded, path }
    return [
        ...collectionHandlers(
            {
                ...common,
                build: (body: Created, id) => ({
                    ...sampleBrand,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.brands = rows),
                matches: (row, query) =>
                    contains(row.title, query.get('TitleQuery')) &&
                    contains(
                        `${row.name} ${row.surname}`,
                        query.get('FullNameQuery')
                    ),
                route: '/Employee/Brands',
                rows: () => state.brands,
                toListItem: row => ({ ...row, roleId: row.role.id }),
            },
            ALL_OPERATIONS
        ),
        ...collectionHandlers(
            {
                ...common,
                build: (body: Created, id) => ({
                    ...sampleCorporate,
                    ...body,
                    ...fresh(id),
                }),
                commit: rows => (state.corporates = rows),
                matches: (row, query) =>
                    contains(row.name, query.get('NameQuery')) &&
                    contains(row.accountCode, query.get('AccountCodeQuery')),
                route: '/Employee/Corporates',
                rows: () => state.corporates,
                toListItem: row => ({
                    ...row,
                    roleId: row.role.id,
                    roleName: row.role.name,
                }),
            },
            ALL_OPERATIONS
        ),
    ]
}

function fresh(id: string) {
    return { createDate: new Date().toISOString(), id }
}
