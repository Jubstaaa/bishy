import {
    employeeCardTypeCreateCardType,
    employeeCardTypeDeleteCardType,
    employeeCardTypeGetCardTypeById,
    employeeCardTypeGetCardTypes,
    employeeCardTypeUpdateCardType,
    employeeOrganizationCategoryCreateOrganizationCategory,
    employeeOrganizationCategoryDeleteOrganizationCategory,
    employeeOrganizationCategoryGetOrganizationCategories,
    employeeOrganizationCategoryGetOrganizationCategoryById,
    employeeOrganizationCategoryUpdateOrganizationCategory,
    employeeOrganizationCreateOrganization,
    employeeOrganizationDeleteOrganization,
    employeeOrganizationGetOrganizationById,
    employeeOrganizationGetOrganizations,
    employeeOrganizationUpdateOrganization,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const imagesResources = defineResources({
    cardTypes: {
        create: employeeCardTypeCreateCardType,
        list: {
            call: employeeCardTypeGetCardTypes,
            filters: {
                isVirtual: 'IsVirtual',
                name: 'NameQuery',
                productCode: 'ProductCodeQuery',
                status: 'Status',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeCardTypeGetCardTypeById,
        permissions: {
            create: 'CreateCardType',
            delete: 'DeleteCardType',
            edit: 'UpdateCardType',
            list: 'DisplayCardType',
            show: 'DisplayCardTypeDetail',
        },
        remove: employeeCardTypeDeleteCardType,
        update: employeeCardTypeUpdateCardType,
    },
    organizationCategories: {
        create: employeeOrganizationCategoryCreateOrganizationCategory,
        list: {
            call: employeeOrganizationCategoryGetOrganizationCategories,
            filters: { status: 'Status', title: 'TitleQuery' },
            sorts: CREATED_FIRST,
        },
        one: employeeOrganizationCategoryGetOrganizationCategoryById,
        permissions: {
            create: 'CreateOrganizationCategory',
            delete: 'DeleteOrganizationCategory',
            edit: 'UpdateOrganizationCategory',
            list: 'DisplayOrganizationCategory',
            show: 'DisplayOrganizationCategoryDetail',
        },
        remove: employeeOrganizationCategoryDeleteOrganizationCategory,
        update: employeeOrganizationCategoryUpdateOrganizationCategory,
    },
    organizations: {
        create: employeeOrganizationCreateOrganization,
        list: {
            call: employeeOrganizationGetOrganizations,
            filters: { name: 'NameQuery', status: 'Status' },
            sorts: CREATED_FIRST,
        },
        one: employeeOrganizationGetOrganizationById,
        permissions: {
            create: 'CreateOrganization',
            delete: 'DeleteOrganization',
            edit: 'UpdateOrganization',
            list: 'DisplayOrganization',
            show: 'DisplayOrganizationDetail',
        },
        remove: employeeOrganizationDeleteOrganization,
        update: employeeOrganizationUpdateOrganization,
    },
})
