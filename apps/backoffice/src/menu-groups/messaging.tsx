import {
    Bell,
    BellRing,
    Megaphone,
    MessageSquareText,
    Phone,
    Tag,
} from 'lucide-react'

import { t } from '@/copy'
import { ICON_SIZE } from '@/menu-groups/icon-size'
import { menuGroup } from '@/menu-groups/menu-group'

export const messagingMenu = menuGroup(
    'messagingGroup',
    {
        icon: <Megaphone size={ICON_SIZE} />,
        label: t('backoffice.menuGroups.messaging'),
    },
    [
        {
            create: '/communication-campaigns/create',
            list: '/communication-campaigns',
            meta: {
                icon: <Megaphone size={ICON_SIZE} />,
                label: t('backoffice.resources.communicationCampaigns'),
            },
            name: 'communicationCampaigns',
            show: '/communication-campaigns/show/:id',
        },
        {
            create: '/sms-templates/create',
            edit: '/sms-templates/edit/:id',
            list: '/sms-templates',
            meta: {
                icon: <Phone size={ICON_SIZE} />,
                label: t('backoffice.resources.smsTemplates'),
            },
            name: 'smsTemplates',
            show: '/sms-templates/show/:id',
        },
        {
            create: '/notification-templates/create',
            edit: '/notification-templates/edit/:id',
            list: '/notification-templates',
            meta: {
                icon: <Bell size={ICON_SIZE} />,
                label: t('backoffice.resources.notificationTemplates'),
            },
            name: 'notificationTemplates',
            show: '/notification-templates/show/:id',
        },
        {
            create: '/notification-template-configs/create',
            edit: '/notification-template-configs/edit/:id',
            list: '/notification-template-configs',
            meta: {
                icon: <BellRing size={ICON_SIZE} />,
                label: t('backoffice.resources.notificationTemplateConfigs'),
            },
            name: 'notificationTemplateConfigs',
            show: '/notification-template-configs/show/:id',
        },
        {
            create: '/template-parameters/create',
            edit: '/template-parameters/edit/:id',
            list: '/template-parameters',
            meta: {
                icon: <Tag size={ICON_SIZE} />,
                label: t('backoffice.resources.templateParameters'),
            },
            name: 'templateParameters',
            show: '/template-parameters/show/:id',
        },
        {
            create: '/feedback-templates/create',
            edit: '/feedback-templates/edit/:id',
            list: '/feedback-templates',
            meta: {
                icon: <MessageSquareText size={ICON_SIZE} />,
                label: t('backoffice.resources.feedbackTemplates'),
            },
            name: 'feedbackTemplates',
            show: '/feedback-templates/show/:id',
        },
    ]
)
