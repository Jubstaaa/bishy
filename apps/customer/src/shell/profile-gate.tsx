import { IdleLogout } from '@bishy/dashboard'
import { useQuery } from '@tanstack/react-query'
import { Navigate, Outlet, useLocation } from 'react-router'

import { profileQuery } from '@/profile-query'
import { useServices } from '@/services'
import { CHANGE_PIN_PATH, VERIFY_ADDRESS_PATH } from '@/shell/gate-paths'
import { UnauthorizedAttemptsDialog } from '@/shell/unauthorized-attempts-dialog'

const GATE_PATHS = new Set([CHANGE_PIN_PATH, VERIFY_ADDRESS_PATH])

export function ProfileGate() {
    const services = useServices()
    const { data: profile } = useQuery(profileQuery())
    const { pathname } = useLocation()
    const required = profile?.isPasswordExpired
        ? CHANGE_PIN_PATH
        : profile?.isAddressVerified === false
          ? VERIFY_ADDRESS_PATH
          : undefined
    if (required && pathname !== required)
        return <Navigate replace to={required} />
    if (!required && GATE_PATHS.has(pathname))
        return <Navigate replace to="/" />
    return (
        <>
            <IdleLogout services={services} />
            <Outlet />
            {profile?.isPasswordExpired ? null : <UnauthorizedAttemptsDialog />}
        </>
    )
}
