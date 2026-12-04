import { PageHeader } from '@bishy/dashboard'
import { useInfiniteQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { blocksQuery } from '@/friends/blocks-query'
import { PagedList } from '@/friends/paged-list'
import { BlockRow } from '@/pages/blocked/block-row'
import { PageTitle } from '@/shell/page-title'

export function BlockedUsersPage() {
    const query = useInfiniteQuery(blocksQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.blocked.title')} />
            <PageHeader
                description={t('customer.blocked.tip')}
                title={t('customer.blocked.title')}
            />
            <PagedList
                empty={{
                    hint: t('customer.blocked.empty.hint'),
                    title: t('customer.blocked.empty.title'),
                }}
                label={t('customer.blocked.title')}
                query={query}
                renderItem={block => <BlockRow block={block} />}
            />
        </div>
    )
}
