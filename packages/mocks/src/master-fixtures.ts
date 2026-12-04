import type {
    EmployeeGetBankBinByIdViewModel,
    EmployeeGetBankByIdViewModel,
    EmployeeGetBrandByIdViewModel,
    EmployeeGetContractedBankAccountByIdViewModel,
    EmployeeGetCorporateByIdViewModel,
} from '@bishy/api'

import { roles } from './access-fixtures'

const stamp = { createDate: '2026-02-10T09:00:00Z', status: 0 } as const

const image = (name: string) => ({
    large: `https://cdn.bishy.example/${name}-large.png`,
    small: `https://cdn.bishy.example/${name}-small.png`,
    thumbnail: `https://cdn.bishy.example/${name}-thumb.png`,
})

export const sampleBank: EmployeeGetBankByIdViewModel = {
    ...stamp,
    code: '0062',
    darkImageUrl: image('garanti-dark'),
    id: 'ba000000-0000-4000-8000-000000000001',
    lightImageUrl: image('garanti-light'),
    name: 'Garanti BBVA',
}

export const banks: EmployeeGetBankByIdViewModel[] = [
    sampleBank,
    {
        ...stamp,
        code: '0064',
        createDate: '2026-02-11T09:00:00Z',
        darkImageUrl: image('isbank-dark'),
        id: 'ba000000-0000-4000-8000-000000000002',
        lightImageUrl: image('isbank-light'),
        name: 'İş Bankası',
    },
]

export type BankBinRow = EmployeeGetBankBinByIdViewModel & { bankId: string }

export const sampleBin: BankBinRow = {
    ...stamp,
    bank: sampleBank,
    bankId: sampleBank.id,
    bin: '540667',
    id: 'bb000000-0000-4000-8000-000000000001',
    panLength: 16,
}

export const bankBins: BankBinRow[] = [sampleBin]

export const sampleContractedAccount: EmployeeGetContractedBankAccountByIdViewModel =
    {
        ...stamp,
        accountHolder: 'Bishy Ödeme Hizmetleri A.Ş.',
        bankName: 'Garanti BBVA',
        darkImageUrl: image('garanti-dark'),
        iban: 'TR330006100519786457841326',
        id: 'bc000000-0000-4000-8000-000000000001',
        lightImageUrl: image('garanti-light'),
    }

export const contractedBankAccounts: EmployeeGetContractedBankAccountByIdViewModel[] =
    [sampleContractedAccount]

const supportRole = roles[0]

export const sampleBrand: EmployeeGetBrandByIdViewModel = {
    ...stamp,
    dialCode: '+90',
    email: 'merve.kaya@kahvedunyasi.example',
    id: 'b4000000-0000-4000-8000-000000000001',
    imageUrl: image('kahve'),
    name: 'Merve',
    phone: '5550000002',
    role: {
        createDate: stamp.createDate,
        description: supportRole?.localizations[0]?.description ?? '',
        id: supportRole?.id ?? '',
        key: 'brand',
        name: 'Marka',
        status: 0,
        userType: 2,
    },
    roleName: 'Marka',
    surname: 'Kaya',
    title: 'Pazarlama müdürü',
}

export const brands: EmployeeGetBrandByIdViewModel[] = [sampleBrand]

export const sampleCorporate: EmployeeGetCorporateByIdViewModel = {
    ...stamp,
    accountCode: '2000000001',
    displayName: 'Yıldız Market',
    email: 'muhasebe@yildizmarket.example',
    id: 'b5000000-0000-4000-8000-000000000001',
    imageUrl: image('yildiz'),
    name: 'Yıldız Market A.Ş.',
    phone: '5550000003',
    role: sampleBrand.role,
}

export const corporates: EmployeeGetCorporateByIdViewModel[] = [sampleCorporate]
