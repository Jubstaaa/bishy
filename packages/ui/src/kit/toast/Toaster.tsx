'use client'

import type { ReactElement } from 'react'

import { Toaster as SonnerToaster } from 'sonner'

interface ToasterProps {
    label: string
}

export const Toaster = ({ label }: ToasterProps): ReactElement => (
    <SonnerToaster
        containerAriaLabel={label}
        toastOptions={{
            classNames: {
                description: '!text-tertiary',
                toast: '!rounded-lg !bg-ui-primary !text-ui-primary !ring-1 !ring-ui-secondary !border-0 !shadow-lg !font-body',
            },
        }}
    />
)
