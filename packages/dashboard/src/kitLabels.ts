import type { PaginationLabels } from '@bishy/ui/kit'

import { t } from './copy'

export const paginationLabels: PaginationLabels = {
    navigation: t('dashboard.table.pagination'),
    next: t('dashboard.table.next'),
    page: page => t('dashboard.table.page', { page: String(page) }),
    previous: t('dashboard.table.previous'),
    status: (page, count) =>
        t('dashboard.table.pageOf', {
            count: String(count),
            page: String(page),
        }),
}

export const passwordToggleLabels = {
    hide: t('dashboard.kit.passwordHide'),
    show: t('dashboard.kit.passwordShow'),
}

export const uploadLabels = {
    browseLabel: t('dashboard.kit.uploadBrowse'),
    dropLabel: t('dashboard.kit.uploadDrop'),
}

export const legalLinks = [
    { href: 'https://bishy.com.tr/kvkk', label: t('dashboard.legal.kvkk') },
    {
        href: 'https://bishy.com.tr/aydinlatma-metni',
        label: t('dashboard.legal.privacy'),
    },
    {
        href: 'https://bishy.com.tr/kullanim-sozlesmesi',
        label: t('dashboard.legal.terms'),
    },
]
