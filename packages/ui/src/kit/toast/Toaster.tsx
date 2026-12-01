'use client'

import type { ReactElement } from 'react'

import { Toaster as SonnerToaster } from 'sonner'

interface ToasterProps {
    label: string
    theme: 'dark' | 'light' | 'system'
}

export const Toaster = ({ label, theme }: ToasterProps): ReactElement => (
    <SonnerToaster
        containerAriaLabel={label}
        theme={theme}
        toastOptions={{
            classNames: {
                description: '!text-tertiary',
                toast: '!rounded-lg !bg-ui-primary !text-ui-primary !ring-1 !ring-ui-secondary !border-0 !shadow-lg !font-body',
            },
        }}
    />
)
