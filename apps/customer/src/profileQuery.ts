import { customerUserGetUserProfileOptions } from '@bishy/api'

const PROFILE_STALE_MS = 60_000

export const profileQuery = () => ({
    ...customerUserGetUserProfileOptions(),
    staleTime: PROFILE_STALE_MS,
})
