import { useWarnAboutChange } from '@refinedev/core'
import { useCallback, useEffect } from 'react'
import { useBeforeUnload, useBlocker, useLocation } from 'react-router'

import { ConfirmDialog } from '../components/confirm-dialog'
import { t } from '../copy'
import { LOGIN_PATH } from '../session/paths'

export function UnsavedChangesDialog() {
    const { setWarnWhen, warnWhen } = useWarnAboutChange()
    const { pathname } = useLocation()
    const blocker = useBlocker(
        ({ currentLocation, nextLocation }) =>
            warnWhen &&
            nextLocation.pathname !== LOGIN_PATH &&
            currentLocation.pathname !== nextLocation.pathname
    )
    useEffect(
        () => () => {
            setWarnWhen(false)
        },
        [pathname, setWarnWhen]
    )
    useBeforeUnload(
        useCallback(
            event => {
                if (warnWhen) event.preventDefault()
            },
            [warnWhen]
        )
    )
    return (
        <ConfirmDialog
            confirmLabel={t('dashboard.unsaved.leave')}
            description={t('dashboard.unsaved.description')}
            onConfirm={() => {
                setWarnWhen(false)
                blocker.proceed?.()
            }}
            onOpenChange={open => {
                if (!open) blocker.reset?.()
            }}
            open={blocker.state === 'blocked'}
            title={t('dashboard.unsaved.title')}
        />
    )
}
