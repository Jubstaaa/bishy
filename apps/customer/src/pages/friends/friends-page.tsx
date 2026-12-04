import { LinkButton, PageHeader } from '@bishy/dashboard'
import { useInfiniteQuery } from '@tanstack/react-query'

import { t } from '@/copy'
import { friendsQuery } from '@/friends/friends-query'
import { PagedList } from '@/friends/paged-list'
import { FriendRow } from '@/pages/friends/friend-row'
import { PageTitle } from '@/shell/page-title'

export function FriendsPage() {
    const query = useInfiniteQuery(friendsQuery())
    return (
        <div className="flex max-w-3xl flex-col gap-6">
            <PageTitle title={t('customer.friends.title')} />
            <PageHeader
                actions={
                    <>
                        <LinkButton to="/friends/new" variant="default">
                            {t('customer.friends.add.title')}
                        </LinkButton>
                        <LinkButton to="/friends/invite">
                            {t('customer.friends.invite.title')}
                        </LinkButton>
                    </>
                }
                description={t('customer.friends.tip')}
                title={t('customer.friends.title')}
            />
            <PagedList
                empty={{
                    hint: t('customer.friends.empty.hint'),
                    title: t('customer.friends.empty.title'),
                }}
                label={t('customer.friends.title')}
                query={query}
                renderItem={friend => <FriendRow friend={friend} />}
            />
        </div>
    )
}
