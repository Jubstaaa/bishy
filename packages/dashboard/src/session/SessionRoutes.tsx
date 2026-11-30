import type { QueryKey, UseQueryOptions } from '@tanstack/react-query'

import { Skeleton } from '@heroui/react'
import { useQuery } from '@tanstack/react-query'
import { Navigate, Outlet } from 'react-router'

import { LOGIN_PATH } from './paths'

const PROFILE_STALE_MS = 60_000

type ProfileQuery<TProfile, TKey extends QueryKey> = () => UseQueryOptions<
    TProfile,
    Error,
    TProfile,
    TKey
>

export function GuestRoute<TProfile, TKey extends QueryKey>({
    profileQuery,
}: {
    profileQuery: ProfileQuery<TProfile, TKey>
}) {
    const { isError, isPending } = useQuery({
        ...profileQuery(),
        staleTime: PROFILE_STALE_MS,
    })
    if (isPending) return <SessionPending />
    return isError ? <Outlet /> : <Navigate replace to="/" />
}

export function SessionRoute<TProfile, TKey extends QueryKey>({
    profileQuery,
}: {
    profileQuery: ProfileQuery<TProfile, TKey>
}) {
    const { isError, isPending } = useQuery({
        ...profileQuery(),
        staleTime: PROFILE_STALE_MS,
    })
    if (isPending) return <SessionPending />
    return isError ? <Navigate replace to={LOGIN_PATH} /> : <Outlet />
}

function SessionPending() {
    return (
        <div aria-busy="true" className="grid min-h-dvh place-items-center p-4">
            <Skeleton className="h-40 w-full max-w-sm rounded-3xl" />
        </div>
    )
}
