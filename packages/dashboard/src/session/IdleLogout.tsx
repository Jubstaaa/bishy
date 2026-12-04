import { Button } from '@bishy/ui/components/button'
import { Dialog, Modal, ModalOverlay } from '@bishy/ui/kit'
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
        <ModalOverlay
            isDismissable={false}
            isKeyboardDismissDisabled
            isOpen={prompted}>
            <Modal className="max-w-100">
                <Dialog
                    aria-label={t('dashboard.idle.title')}
                    role="alertdialog">
                    <div className="flex flex-col gap-5 p-6">
                        <div className="flex flex-col gap-1">
                            <h2 className="text-lg font-semibold text-ui-primary">
                                {t('dashboard.idle.title')}
                            </h2>
                            <p className="text-sm text-tertiary">
                                <SecondsLeft
                                    getRemainingTime={() =>
                                        timer.getRemainingTime()
                                    }
                                />
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <Button
                                onClick={signOut}
                                size="lg"
                                type="button"
                                variant="outline">
                                {t('dashboard.idle.signOut')}
                            </Button>
                            <Button
                                onClick={() => {
                                    timer.activate()
                                }}
                                size="lg"
                                type="button">
                                {t('dashboard.idle.stay')}
                            </Button>
                        </div>
                    </div>
                </Dialog>
            </Modal>
        </ModalOverlay>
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
