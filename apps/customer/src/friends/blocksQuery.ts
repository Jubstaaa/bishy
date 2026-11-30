import {
    customerCustomerBlockGetBlocksCustomerCustomerBlocks,
    customerCustomerBlockGetBlocksCustomerCustomerBlocksQueryKey,
} from '@bishy/api'
import { infiniteQueryOptions } from '@tanstack/react-query'

const PAGE_SIZE = 20

interface PageInfo {
    hasNextPage: boolean
    pageIndex: number
}

export const blocksQuery = () =>
    infiniteQueryOptions({
        getNextPageParam: ({ hasNextPage, pageIndex }: PageInfo) =>
            hasNextPage ? pageIndex + 1 : undefined,
        initialPageParam: 1,
        queryFn: async ({ pageParam, signal }) => {
            const { data } =
                await customerCustomerBlockGetBlocksCustomerCustomerBlocks({
                    query: { PageIndex: pageParam, PageSize: PAGE_SIZE },
                    signal,
                    throwOnError: true,
                })
            return data
        },
        queryKey: [
            ...customerCustomerBlockGetBlocksCustomerCustomerBlocksQueryKey(),
            'pages',
        ],
    })
