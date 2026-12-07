import {
    employeeNotificationTemplateConfigCreateNotificationTemplateConfig,
    employeeNotificationTemplateConfigDeleteNotificationTemplateConfig,
    employeeNotificationTemplateConfigGetNotificationTemplateConfigById,
    employeeNotificationTemplateConfigGetNotificationTemplateConfigs,
    employeeNotificationTemplateConfigUpdateNotificationTemplateConfig,
    employeeNotificationTemplateCreateNotificationTemplate,
    employeeNotificationTemplateDeleteNotificationTemplate,
    employeeNotificationTemplateGetNotificationTemplateById,
    employeeNotificationTemplateGetNotificationTemplates,
    employeeNotificationTemplateUpdateNotificationTemplate,
    employeeTemplateParameterCreateTemplateParameter,
    employeeTemplateParameterDeleteTemplateParameter,
    employeeTemplateParameterGetTemplateParameterById,
    employeeTemplateParameterGetTemplateParameters,
    employeeTemplateParameterUpdateTemplateParameter,
} from '@bishy/api'
import { defineResources } from '@bishy/dashboard'

import { CREATED_FIRST } from '@/resource-groups/created-first'

export const templatesResources = defineResources({
    notificationTemplateConfigs: {
        create: employeeNotificationTemplateConfigCreateNotificationTemplateConfig,
        list: {
            call: employeeNotificationTemplateConfigGetNotificationTemplateConfigs,
            filters: { status: 'Status', title: 'TitleQuery' },
            sorts: CREATED_FIRST,
        },
        one: employeeNotificationTemplateConfigGetNotificationTemplateConfigById,
        permissions: {
            create: 'CreateNotificationTemplateConfig',
            delete: 'DeleteNotificationTemplateConfig',
            edit: 'UpdateNotificationTemplateConfig',
            list: 'DisplayNotificationTemplateConfig',
            show: 'DisplayNotificationTemplateConfigDetail',
        },
        remove: employeeNotificationTemplateConfigDeleteNotificationTemplateConfig,
        update: employeeNotificationTemplateConfigUpdateNotificationTemplateConfig,
    },
    notificationTemplates: {
        create: employeeNotificationTemplateCreateNotificationTemplate,
        list: {
            call: employeeNotificationTemplateGetNotificationTemplates,
            filters: {
                platformType: 'PlatformType',
                status: 'Status',
                title: 'TitleQuery',
                type: 'Type',
                userType: 'UserType',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeNotificationTemplateGetNotificationTemplateById,
        permissions: {
            create: 'CreateNotificationTemplate',
            delete: 'DeleteNotificationTemplate',
            edit: 'UpdateNotificationTemplate',
            list: 'DisplayNotificationTemplate',
            show: 'DisplayNotificationTemplateDetail',
        },
        remove: employeeNotificationTemplateDeleteNotificationTemplate,
        update: employeeNotificationTemplateUpdateNotificationTemplate,
    },
    templateParameters: {
        create: employeeTemplateParameterCreateTemplateParameter,
        list: {
            call: employeeTemplateParameterGetTemplateParameters,
            filters: {
                isAutomated: 'IsAutomated',
                name: 'NameQuery',
                status: 'Status',
                tag: 'TagQuery',
            },
            sorts: CREATED_FIRST,
        },
        one: employeeTemplateParameterGetTemplateParameterById,
        permissions: {
            create: 'CreateTemplateParameter',
            delete: 'DeleteTemplateParameter',
            edit: 'UpdateTemplateParameter',
            list: 'DisplayTemplateParameter',
            show: 'DisplayTemplateParameterDetail',
        },
        remove: employeeTemplateParameterDeleteTemplateParameter,
        update: employeeTemplateParameterUpdateTemplateParameter,
    },
})
