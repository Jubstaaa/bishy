import { Button } from '@bishy/ui/components/button'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@bishy/ui/components/dialog'
import { useEffect, useState, useSyncExternalStore } from 'react'
import { useIdleTimer } from 'react-idle-timer'

import type { SessionServices } from '../app/services'

import { t } from '../copy'
import { useSignOut } from './useSignOut'

const IDLE_TIMEOUT_MS = 20 * 60_000
const IDLE_PROMPT_MS = 60_000

const COUNT_TICK_MS = 1000

export function IdleLogout({
    enabled = process.env.NODE_ENV !== 'development',
    promptMs = IDLE_PROMPT_MS,
    services,
    timeoutMs = IDLE_TIMEOUT_MS,
}: {
    enabled?: boolean
    promptMs?: number
    services: Pick<SessionServices, 'queryClient' | 'session'>
    timeoutMs?: number
}) {
    const { reauth } = services.session
    const reauthState = useSyncExternalStore(reauth.subscribe, reauth.getState)
    const signOut = useSignOut(services)
    const [prompted, setPrompted] = useState(false)
    const timer = useIdleTimer({
        crossTab: true,
        disabled: !enabled || reauthState.status !== 'idle',
        onActive: () => {
            setPrompted(false)
        },
        onIdle: () => {
            setPrompted(false)
            signOut()
        },
        onPrompt: () => {
            setPrompted(true)
        },
        promptBeforeIdle: promptMs,
        stopOnIdle: true,
        timeout: timeoutMs,
    })
    return (
        <Dialog open={prompted}>
            <DialogContent
                onEscapeKeyDown={event => {
                    event.preventDefault()
                }}
                onInteractOutside={event => {
                    event.preventDefault()
                }}
                showCloseButton={false}>
                <DialogHeader>
                    <DialogTitle>{t('dashboard.idle.title')}</DialogTitle>
                    <DialogDescription>
                        <SecondsLeft
                            getRemainingTime={() => timer.getRemainingTime()}
                        />
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button onClick={signOut} variant="ghost">
                        {t('dashboard.idle.signOut')}
                    </Button>
                    <Button
                        onClick={() => {
                            timer.activate()
                        }}>
                        {t('dashboard.idle.stay')}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function SecondsLeft({ getRemainingTime }: { getRemainingTime: () => number }) {
    const seconds = () => Math.ceil(getRemainingTime() / COUNT_TICK_MS)
    const [left, setLeft] = useState(seconds)
    useEffect(() => {
        const id = setInterval(() => {
            setLeft(seconds())
        }, COUNT_TICK_MS)
        return () => {
            clearInterval(id)
        }
    })
    return t('dashboard.idle.description', { seconds: String(left) })
}
