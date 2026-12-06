import { customerUserGetUserProfileOptions } from '@bishy/api/shell'

const PROFILE_STALE_MS = 60_000

export const profileQuery = () => ({
    ...customerUserGetUserProfileOptions(),
    staleTime: PROFILE_STALE_MS,
})
