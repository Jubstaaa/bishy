import type { ReactElement, ReactNode } from 'react'

import {
    AlertCircle,
    AlertTriangle,
    CheckCircle,
    InfoCircle,
} from '@untitledui/icons'

import type { IconComponent } from '../utils/isReactComponent'

import { cx } from '../utils/cx'

type AlertTone = 'error' | 'info' | 'success' | 'warning'

const toneStyles: Record<AlertTone, { icon: IconComponent; root: string }> = {
    error: {
        icon: AlertCircle,
        root: 'bg-error-primary text-error-primary ring-error_subtle',
    },
    info: {
        icon: InfoCircle,
        root: 'bg-brand-primary text-brand-secondary ring-brand_alt/30',
    },
    success: {
        icon: CheckCircle,
        root: 'bg-success-primary text-success-primary ring-ui-secondary',
    },
    warning: {
        icon: AlertTriangle,
        root: 'bg-warning-primary text-warning-primary ring-ui-secondary',
    },
}

interface AlertProps {
    children?: ReactNode
    className?: string
    title?: string
    tone?: AlertTone
}

export const Alert = ({
    children,
    className,
    title,
    tone = 'info',
}: AlertProps): ReactElement => {
    const { icon: Icon, root } = toneStyles[tone]

    return (
        <div
            className={cx(
                'flex items-start gap-3 rounded-lg p-4 text-sm ring-1 ring-inset',
                root,
                className
            )}
            role={tone === 'error' ? 'alert' : 'status'}>
            <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
            <div className="flex min-w-0 flex-col gap-1">
                {title && <p className="font-semibold">{title}</p>}
                {children && <div>{children}</div>}
            </div>
        </div>
    )
}
