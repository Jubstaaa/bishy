import {
    employeeCashbackCreateCashback,
    employeeCashbackDeleteCashback,
    employeeCashbackGetCashbackById,
    employeeCashbackGetCashbacks,
    employeeCashbackUpdateCashback,
    employeeCurrencyCreateCurrency,
    employeeCurrencyDeleteCurrency,
    employeeCurrencyGetCurrencies,
    employeeCurrencyGetCurrencyById,
    employeeCurrencyUpdateCurrency,
    employeeFortuneWheelCreateFortuneWheel,
    employeeFortuneWheelDeleteFortuneWheel,
    employeeFortuneWheelGetFortuneWheelById,
    employeeFortuneWheelGetFortuneWheels,
    employeeFortuneWheelUpdateFortuneWheel,
    employeeSplashCreateSplash,
    employeeSplashDeleteSplash,
    employeeSplashGetSplashById,
    employeeSplashGetSplashes,
    employeeSplashUpdateSplash,
    employeeUserFortuneWheelGetUserFortuneWheels,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const appContentResources = defineResources({
    cashbacks: {
        create: employeeCashbackCreateCashback,
        list: {
            call: employeeCashbackGetCashbacks,
            filters: {
                from: 'StartBeginDate',
                status: 'Status',
                title: 'TitleQuery',
                to: 'EndBeginDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCashbackGetCashbackById,
        permissions: {
            create: 'CreateCashback',
            delete: 'DeleteCashback',
            edit: 'UpdateCashback',
            list: 'DisplayCashback',
            show: 'DisplayCashbackDetail',
        },
        remove: employeeCashbackDeleteCashback,
        update: employeeCashbackUpdateCashback,
    },
    currencies: {
        create: employeeCurrencyCreateCurrency,
        list: {
            call: employeeCurrencyGetCurrencies,
            filters: {
                code: 'CodeQuery',
                status: 'Status',
                symbol: 'SymbolQuery',
                title: 'TitleQuery',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCurrencyGetCurrencyById,
        permissions: {
            create: 'CreateCurrency',
            delete: 'DeleteCurrency',
            edit: 'UpdateCurrency',
            list: 'DisplayCurrency',
            show: 'DisplayCurrencyDetail',
        },
        remove: employeeCurrencyDeleteCurrency,
        update: employeeCurrencyUpdateCurrency,
    },
    fortuneWheels: {
        create: employeeFortuneWheelCreateFortuneWheel,
        list: {
            call: employeeFortuneWheelGetFortuneWheels,
            filters: {
                amount: 'Amount',
                probability: 'Probability',
                sequence: 'Sequence',
                status: 'Status',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeFortuneWheelGetFortuneWheelById,
        permissions: {
            create: 'CreateFortuneWheel',
            delete: 'DeleteFortuneWheel',
            edit: 'UpdateFortuneWheel',
            list: 'DisplayFortuneWheel',
            show: 'DisplayFortuneWheelDetail',
        },
        remove: employeeFortuneWheelDeleteFortuneWheel,
        update: employeeFortuneWheelUpdateFortuneWheel,
    },
    splashes: {
        create: employeeSplashCreateSplash,
        list: {
            call: employeeSplashGetSplashes,
            filters: {
                from: 'StartBeginDate',
                name: 'NameQuery',
                status: 'Status',
                to: 'EndBeginDate',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeSplashGetSplashById,
        permissions: {
            create: 'CreateSplash',
            delete: 'DeleteSplash',
            edit: 'UpdateSplash',
            list: 'DisplaySplash',
            show: 'DisplaySplashDetail',
        },
        remove: employeeSplashDeleteSplash,
        update: employeeSplashUpdateSplash,
    },
    userFortuneWheels: {
        list: {
            call: employeeUserFortuneWheelGetUserFortuneWheels,
            filters: {
                from: 'StartDate',
                fullName: 'FullNameQuery',
                to: 'EndDate',
                type: 'FortuneWheelType',
            },
            sorts: CREATED_FIRST,
        },
        permissions: { list: 'DisplayUserFortuneWheel' },
    },
})
