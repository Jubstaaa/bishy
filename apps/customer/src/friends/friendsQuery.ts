import {
    customerFriendGetFriends,
    customerFriendGetFriendsQueryKey,
} from '@bishy/api'
import { infiniteQueryOptions } from '@tanstack/react-query'

const PAGE_SIZE = 20

interface PageInfo {
    hasNextPage: boolean
    pageIndex: number
}

export const friendsQuery = () =>
    infiniteQueryOptions({
        getNextPageParam: ({ hasNextPage, pageIndex }: PageInfo) =>
            hasNextPage ? pageIndex + 1 : undefined,
        initialPageParam: 1,
        queryFn: async ({ pageParam, signal }) => {
            const { data } = await customerFriendGetFriends({
                query: { pageIndex: pageParam, pageSize: PAGE_SIZE },
                signal,
                throwOnError: true,
            })
            return data
        },
        queryKey: [...customerFriendGetFriendsQueryKey(), 'pages'],
    })
