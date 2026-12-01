'use client'

import type { ChangeEvent, DragEvent, ReactElement, RefObject } from 'react'

import { UploadCloud02 } from '@untitledui/icons'
import { useId, useRef, useState } from 'react'

import { Button } from '../buttons/Button'
import { FeaturedIcon } from '../featured-icon/FeaturedIcon'
import { cx } from '../utils/cx'

interface FileUploadDropZoneProps {
    accept?: string
    allowsMultiple?: boolean
    browseLabel: string
    className?: string
    dropLabel: string
    hint: string
    inputLabel?: string
    isDisabled?: boolean
    maxSize?: number
    onDropFiles?: (files: FileList) => void
    onDropUnacceptedFiles?: (files: FileList) => void
    onSizeLimitExceed?: (files: FileList) => void
}

const isFileTypeAccepted = (file: File, accept?: string): boolean => {
    if (!accept) return true

    return accept
        .split(',')
        .map(type => type.trim().toLowerCase())
        .some(type => {
            if (type.startsWith('.')) {
                return file.name.toLowerCase().endsWith(type)
            }

            if (type.endsWith('/*')) {
                return file.type.startsWith(type.slice(0, -1))
            }

            return file.type === type
        })
}

const toFileList = (files: File[]): FileList => {
    const transfer = new DataTransfer()
    files.forEach(file => transfer.items.add(file))

    return transfer.files
}

type FileBucket = 'accepted' | 'oversized' | 'unaccepted'

const sortFiles = (
    files: File[],
    accept?: string,
    maxSize?: number
): Record<FileBucket, File[]> => {
    const buckets: Record<FileBucket, File[]> = {
        accepted: [],
        oversized: [],
        unaccepted: [],
    }

    files.forEach(file => {
        if (maxSize && file.size > maxSize) buckets.oversized.push(file)
        else if (isFileTypeAccepted(file, accept)) buckets.accepted.push(file)
        else buckets.unaccepted.push(file)
    })

    return buckets
}

interface DropZoneContentProps extends Pick<
    FileUploadDropZoneProps,
    | 'accept'
    | 'allowsMultiple'
    | 'browseLabel'
    | 'dropLabel'
    | 'hint'
    | 'inputLabel'
    | 'isDisabled'
> {
    inputRef: RefObject<HTMLInputElement | null>
    isInvalid: boolean
    onChange: (event: ChangeEvent<HTMLInputElement>) => void
}

const DropZoneContent = ({
    accept,
    allowsMultiple,
    browseLabel,
    dropLabel,
    hint,
    inputLabel,
    inputRef,
    isDisabled,
    isInvalid,
    onChange,
}: DropZoneContentProps): ReactElement => {
    const id = useId()

    return (
        <>
            <FeaturedIcon
                className={cx(isDisabled && 'opacity-50')}
                color="gray"
                icon={UploadCloud02}
                size="md"
                theme="modern"
            />

            <div className="flex flex-col gap-1 text-center">
                <div className="flex justify-center gap-1 text-center">
                    <input
                        accept={accept}
                        aria-label={inputLabel}
                        className="peer sr-only"
                        disabled={isDisabled}
                        id={id}
                        multiple={allowsMultiple}
                        onChange={onChange}
                        ref={inputRef}
                        type="file"
                    />
                    <label className="flex cursor-pointer" htmlFor={id}>
                        <Button
                            color="link-color"
                            isDisabled={isDisabled}
                            onClick={() => inputRef.current?.click()}
                            size="md">
                            {browseLabel}
                        </Button>
                    </label>
                    <span className="text-sm max-md:hidden">{dropLabel}</span>
                </div>
                <p
                    className={cx(
                        'text-xs transition duration-100 ease-linear',
                        isInvalid && 'text-error-primary'
                    )}>
                    {hint}
                </p>
            </div>
        </>
    )
}

export const FileUploadDropZone = ({
    accept,
    allowsMultiple = true,
    browseLabel,
    className,
    dropLabel,
    hint,
    inputLabel,
    isDisabled,
    maxSize,
    onDropFiles,
    onDropUnacceptedFiles,
    onSizeLimitExceed,
}: FileUploadDropZoneProps): ReactElement => {
    const inputRef = useRef<HTMLInputElement>(null)
    const [isInvalid, setIsInvalid] = useState(false)
    const [isDraggingOver, setIsDraggingOver] = useState(false)

    const setDragging = (event: DragEvent<HTMLDivElement>, value: boolean) => {
        if (isDisabled) return

        event.preventDefault()
        event.stopPropagation()
        setIsDraggingOver(value)
    }

    const processFiles = (files: File[]): void => {
        const { accepted, oversized, unaccepted } = sortFiles(
            allowsMultiple ? files : files.slice(0, 1),
            accept,
            maxSize
        )

        setIsInvalid(oversized.length > 0 || unaccepted.length > 0)

        if (oversized.length > 0) onSizeLimitExceed?.(toFileList(oversized))
        if (accepted.length > 0) onDropFiles?.(toFileList(accepted))
        if (unaccepted.length > 0) {
            onDropUnacceptedFiles?.(toFileList(unaccepted))
        }

        if (inputRef.current) inputRef.current.value = ''
    }

    const handleDrop = (event: DragEvent<HTMLDivElement>) => {
        if (isDisabled) return

        setDragging(event, false)
        processFiles(Array.from(event.dataTransfer.files))
    }

    const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
        processFiles(Array.from(event.target.files ?? []))
    }

    return (
        <div
            className={cx(
                'relative flex flex-col items-center gap-3 rounded-xl bg-ui-primary px-6 py-4 text-tertiary ring-1 ring-ui-secondary transition duration-100 ease-linear ring-inset',
                isDraggingOver && 'ring-2 ring-brand',
                isDisabled && 'cursor-not-allowed bg-ui-secondary',
                className
            )}
            data-dropzone
            onDragEnd={event => {
                setDragging(event, false)
            }}
            onDragEnter={event => {
                setDragging(event, true)
            }}
            onDragLeave={event => {
                setDragging(event, false)
            }}
            onDragOver={event => {
                setDragging(event, true)
            }}
            onDrop={handleDrop}>
            <DropZoneContent
                accept={accept}
                allowsMultiple={allowsMultiple}
                browseLabel={browseLabel}
                dropLabel={dropLabel}
                hint={hint}
                inputLabel={inputLabel}
                inputRef={inputRef}
                isDisabled={isDisabled}
                isInvalid={isInvalid}
                onChange={handleInputChange}
            />
        </div>
    )
}
