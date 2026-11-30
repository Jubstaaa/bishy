import type { ReactNode } from 'react'

import { ButtonUtility, Dialog, Modal, ModalOverlay } from '@bishy/ui/kit'
import { XClose } from '@untitledui/icons'

import { t } from '../copy'
import { Brand } from './Brand'

export function MobileDrawer({
    appName,
    children,
    isOpen,
    onOpenChange,
}: {
    appName: string
    children: ReactNode
    isOpen: boolean
    onOpenChange: (isOpen: boolean) => void
}) {
    return (
        <ModalOverlay
            className="items-stretch justify-start p-0 sm:p-0"
            isDismissable
            isOpen={isOpen}
            onOpenChange={onOpenChange}>
            <Modal className="h-dvh max-h-none w-65 rounded-none bg-ui-primary sm:rounded-none">
                <Dialog aria-label={t('dashboard.shell.mainNavigation')}>
                    {({ close }) => (
                        <div className="flex h-full flex-col gap-4 p-3">
                            <div className="flex items-center justify-between pl-2">
                                <Brand appName={appName} />
                                <ButtonUtility
                                    color="tertiary"
                                    icon={XClose}
                                    onClick={close}
                                    tooltip={t('dashboard.shell.closeMenu')}
                                />
                            </div>
                            <nav
                                aria-label={t('dashboard.shell.mainNavigation')}
                                className="flex-1 overflow-y-auto">
                                {children}
                            </nav>
                        </div>
                    )}
                </Dialog>
            </Modal>
        </ModalOverlay>
    )
}
