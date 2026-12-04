import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@bishy/ui/components/dialog'
import { type ReactElement, type ReactNode, useRef } from 'react'

import { t } from '../copy'

interface ModalDialogProps {
    children: ReactNode
    className?: string
    description?: ReactNode
    descriptionHidden?: boolean
    onOpenChange?: (open: boolean) => void
    open: boolean
    title: string
    trigger?: ReactElement
}

export function BlockingDialog({
    alert = false,
    children,
    className,
    description,
    open,
    title,
}: Pick<
    ModalDialogProps,
    'children' | 'className' | 'description' | 'open' | 'title'
> & { alert?: boolean }) {
    return (
        <Dialog open={open}>
            <DialogContent
                className={className}
                onEscapeKeyDown={event => {
                    event.preventDefault()
                }}
                onInteractOutside={event => {
                    event.preventDefault()
                }}
                role={alert ? 'alertdialog' : 'dialog'}
                showCloseButton={false}
                {...(description ? {} : { 'aria-describedby': undefined })}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    {description ? (
                        <DialogDescription>{description}</DialogDescription>
                    ) : null}
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    )
}

export function ModalDialog({
    children,
    className,
    description,
    descriptionHidden = false,
    onOpenChange,
    open,
    title,
    trigger,
}: ModalDialogProps) {
    const content = useRef<HTMLDivElement>(null)
    return (
        <Dialog onOpenChange={onOpenChange} open={open}>
            {trigger ? <DialogTrigger asChild>{trigger}</DialogTrigger> : null}
            <DialogContent
                className={className}
                closeLabel={t('dashboard.kit.close')}
                onOpenAutoFocus={event => {
                    event.preventDefault()
                    content.current?.focus()
                }}
                ref={content}
                {...(description ? {} : { 'aria-describedby': undefined })}>
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    {description ? (
                        <DialogDescription
                            className={
                                descriptionHidden ? 'sr-only' : undefined
                            }>
                            {description}
                        </DialogDescription>
                    ) : null}
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    )
}
