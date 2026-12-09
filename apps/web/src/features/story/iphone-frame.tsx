import type { ReactElement, ReactNode } from 'react'

import { SCREEN } from '@/features/story/phone-screens'

export const DEVICE = { height: 868, screenWidth: 390, width: 428 }

const ZOOM = DEVICE.screenWidth / SCREEN.width

export function IphoneFrame({
    children,
}: {
    children: ReactNode
}): ReactElement {
    return (
        <div className="device device-iphone-14-pro">
            <div className="device-frame">
                <div className="device-screen overflow-hidden">
                    <div
                        style={{
                            transform: `scale(${ZOOM})`,
                            transformOrigin: 'top left',
                        }}>
                        {children}
                    </div>
                </div>
            </div>
            <div className="device-stripe" />
            <div className="device-header" />
            <div className="device-sensors" />
            <div className="device-btns" />
            <div className="device-power" />
            <div className="device-home" />
        </div>
    )
}
