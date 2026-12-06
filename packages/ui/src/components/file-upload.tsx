'use client'

import { clamp } from '@base-ui/utils/clamp'
import { NOOP } from '@base-ui/utils/empty'
import { contains } from '@base-ui/utils/shadowDom'
import { ReactStore, useStore } from '@base-ui/utils/store'
import { useAnimationFrame } from '@base-ui/utils/useAnimationFrame'
import { useIsoLayoutEffect } from '@base-ui/utils/useIsoLayoutEffect'
import { useTimeout } from '@base-ui/utils/useTimeout'
import { useValueAsRef } from '@base-ui/utils/useValueAsRef'
import { cn } from 'cn'
import {
    FileArchiveIcon,
    FileAudioIcon,
    FileCodeIcon,
    FileCogIcon,
    FileIcon,
    FileTextIcon,
    FileVideoIcon,
} from 'lucide-react'
import {
    Direction as DirectionPrimitive,
    Slot as SlotPrimitive,
} from 'radix-ui'
import * as React from 'react'

const ROOT_NAME = 'FileUpload'
const DROPZONE_NAME = 'FileUploadDropzone'
const TRIGGER_NAME = 'FileUploadTrigger'
const LIST_NAME = 'FileUploadList'
const ITEM_NAME = 'FileUploadItem'
const ITEM_PREVIEW_NAME = 'FileUploadItemPreview'
const ITEM_METADATA_NAME = 'FileUploadItemMetadata'
const ITEM_PROGRESS_NAME = 'FileUploadItemProgress'
const ITEM_DELETE_NAME = 'FileUploadItemDelete'
const CLEAR_NAME = 'FileUploadClear'

type Direction = 'ltr' | 'rtl'

interface FileState {
    error?: string
    file: File
    progress: number
    status: 'error' | 'idle' | 'success' | 'uploading'
}

interface FileUploadState {
    dragOver: boolean
    files: Map<File, FileState>
    invalid: boolean
}

interface FileUploadStoreContext {
    isValueControlled: boolean
    onValueChange: (files: File[]) => void
}

function formatBytes(bytes: number) {
    if (bytes === 0) return '0 B'
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return `${(bytes / 1024 ** i).toFixed(i ? 1 : 0)} ${sizes[i]}`
}

function getFileIcon(file: File) {
    const type = file.type
    const extension = file.name.split('.').pop()?.toLowerCase() ?? ''

    if (type.startsWith('video/')) {
        return <FileVideoIcon />
    }

    if (type.startsWith('audio/')) {
        return <FileAudioIcon />
    }

    if (
        type.startsWith('text/') ||
        ['md', 'pdf', 'rtf', 'txt'].includes(extension)
    ) {
        return <FileTextIcon />
    }

    if (
        [
            'c',
            'cpp',
            'cs',
            'css',
            'html',
            'java',
            'js',
            'json',
            'jsx',
            'php',
            'py',
            'rb',
            'ts',
            'tsx',
            'xml',
        ].includes(extension)
    ) {
        return <FileCodeIcon />
    }

    if (['7z', 'bz2', 'gz', 'rar', 'tar', 'zip'].includes(extension)) {
        return <FileArchiveIcon />
    }

    if (
        ['apk', 'app', 'deb', 'exe', 'msi', 'rpm'].includes(extension) ||
        type.startsWith('application/')
    ) {
        return <FileCogIcon />
    }

    return <FileIcon />
}

const selectors = {
    dragOver: (state: FileUploadState) => state.dragOver,
    fileCount: (state: FileUploadState) => state.files.size,
    fileIndex: (state: FileUploadState, file: File) =>
        Array.from(state.files.keys()).indexOf(file) + 1,
    fileState: (state: FileUploadState, file: File) => state.files.get(file),
    invalid: (state: FileUploadState) => state.invalid,
}

type FileUploadStore = ReturnType<typeof createFileUploadStore>

function createFileUploadStore(
    state: FileUploadState,
    urlCache: WeakMap<File, string>
) {
    const store = new ReactStore<
        FileUploadState,
        FileUploadStoreContext,
        typeof selectors
    >(state, { isValueControlled: false, onValueChange: NOOP }, selectors)

    function setContext(context: Partial<FileUploadStoreContext>) {
        Object.assign(store.context, context)
    }

    function setFiles(files: File[]) {
        store.set('files', getFileStates(files, store.state.files, urlCache))
    }

    function commitFiles(files: File[]) {
        store.context.onValueChange(files)
        if (!store.context.isValueControlled) setFiles(files)
    }

    function updateFileState(file: File, changes: Partial<FileState>) {
        const fileState = store.state.files.get(file)
        if (!fileState) return

        const files = new Map(store.state.files)
        files.set(file, { ...fileState, ...changes })
        store.set('files', files)
    }

    return Object.assign(store, {
        commitFiles,
        setContext,
        setFiles,
        updateFileState,
    })
}

function getFileStates(
    files: File[],
    previousFiles: Map<File, FileState>,
    urlCache: WeakMap<File, string>
) {
    const nextFiles = new Map<File, FileState>()
    for (const file of files) {
        nextFiles.set(
            file,
            previousFiles.get(file) ?? { file, progress: 0, status: 'idle' }
        )
    }

    for (const file of previousFiles.keys()) {
        if (nextFiles.has(file)) continue
        const cachedUrl = urlCache.get(file)
        if (cachedUrl) {
            URL.revokeObjectURL(cachedUrl)
            urlCache.delete(file)
        }
    }

    return nextFiles
}

const StoreContext = React.createContext<FileUploadStore | null>(null)

function useStoreContext(consumerName: string) {
    const context = React.useContext(StoreContext)
    if (!context) {
        throw new Error(
            `\`${consumerName}\` must be used within \`${ROOT_NAME}\``
        )
    }
    return context
}

const selectionCache = new WeakMap<
    (state: FileUploadState) => unknown,
    WeakMap<FileUploadState, { value: unknown }>
>()

interface FileUploadContextValue {
    dir: Direction
    disabled: boolean
    dropzoneId: string
    inputId: string
    inputRef: React.RefObject<HTMLInputElement | null>
    labelId: string
    listId: string
    urlCache: WeakMap<File, string>
}

function selectCached<T>(
    state: FileUploadState,
    selector: (state: FileUploadState) => T
) {
    let cache = selectionCache.get(selector)
    if (!cache) {
        cache = new WeakMap()
        selectionCache.set(selector, cache)
    }

    const cached = cache.get(state)
    if (cached) return cached.value as T

    const value = selector(state)
    cache.set(state, { value })
    return value
}

function useFileUpload<T>(selector: (state: FileUploadState) => T): T {
    const store = useStoreContext('useFileUpload')
    return useStore(store, selectCached<T>, selector)
}

const FileUploadContext = React.createContext<FileUploadContextValue | null>(
    null
)

interface FileUploadDropzoneProps extends React.ComponentProps<'div'> {
    asChild?: boolean
}

interface FileUploadItemContextValue {
    fileState: FileState | undefined
    id: string
    messageId: string
    nameId: string
    sizeId: string
    statusId: string
}

interface FileUploadListProps extends React.ComponentProps<'div'> {
    asChild?: boolean
    forceMount?: boolean
    orientation?: 'horizontal' | 'vertical'
}

interface FileUploadProps extends Omit<
    React.ComponentProps<'div'>,
    'defaultValue' | 'onChange'
> {
    accept?: string
    asChild?: boolean
    defaultValue?: File[]
    dir?: Direction
    disabled?: boolean
    invalid?: boolean
    label?: string
    maxFiles?: number
    maxSize?: number
    multiple?: boolean
    name?: string
    onAccept?: (files: File[]) => void
    onFileAccept?: (file: File) => void
    onFileReject?: (file: File, message: string) => void
    onFileValidate?: (file: File) => null | string | undefined
    onUpload?: (
        files: File[],
        options: {
            onError: (file: File, error: Error) => void
            onProgress: (file: File, progress: number) => void
            onSuccess: (file: File) => void
        }
    ) => Promise<void> | void
    onValueChange?: (files: File[]) => void
    required?: boolean
    value?: File[]
}

interface FileUploadTriggerProps extends React.ComponentProps<'button'> {
    asChild?: boolean
}

function FileUpload(props: FileUploadProps) {
    const {
        accept,
        'aria-label': ariaLabel,
        asChild,
        children,
        className,
        defaultValue,
        'dir': dirProp,
        disabled = false,
        invalid = false,
        label,
        maxFiles,
        maxSize,
        multiple = false,
        name,
        onAccept,
        onFileAccept,
        onFileReject,
        onFileValidate,
        onUpload,
        onValueChange,
        required = false,
        value,
        ...rootProps
    } = props

    const inputId = React.useId()
    const dropzoneId = React.useId()
    const listId = React.useId()
    const labelId = React.useId()

    const dir = DirectionPrimitive.useDirection(dirProp)
    const [urlCache] = React.useState(() => new WeakMap<File, string>())
    const inputRef = React.useRef<HTMLInputElement>(null)

    const [store] = React.useState(() =>
        createFileUploadStore(
            {
                dragOver: false,
                files: getFileStates(
                    value ?? defaultValue ?? [],
                    new Map(),
                    urlCache
                ),
                invalid,
            },
            urlCache
        )
    )

    const isValueControlled = value !== undefined

    useIsoLayoutEffect(() => {
        store.setContext({
            isValueControlled,
            onValueChange: onValueChange ?? NOOP,
        })
    })

    useIsoLayoutEffect(() => {
        if (value === undefined) return
        store.setFiles(value)
    }, [store, value])

    useIsoLayoutEffect(() => {
        store.set('invalid', invalid)
    }, [store, invalid])

    const propsRef = useValueAsRef({
        onAccept,
        onFileAccept,
        onFileReject,
        onFileValidate,
        onUpload,
    })

    const acceptTypes = React.useMemo(
        () => accept?.split(',').map(t => t.trim()) ?? null,
        [accept]
    )

    const progressFrame = useAnimationFrame()
    const invalidTimeout = useTimeout()

    const [onProgress] = React.useState(
        () => (file: File, progress: number) => {
            if (progressFrame.currentId !== null) return
            progressFrame.request(() => {
                store.updateFileState(file, {
                    progress: clamp(progress, 0, 100),
                    status: 'uploading',
                })
            })
        }
    )

    React.useEffect(() => {
        return () => {
            for (const file of store.state.files.keys()) {
                const cachedUrl = urlCache.get(file)
                if (cachedUrl) {
                    URL.revokeObjectURL(cachedUrl)
                }
            }
        }
    }, [store, urlCache])

    const onFilesUpload = React.useCallback(
        async (files: File[]) => {
            try {
                for (const file of files) {
                    store.updateFileState(file, {
                        progress: 0,
                        status: 'uploading',
                    })
                }

                if (propsRef.current.onUpload) {
                    await propsRef.current.onUpload(files, {
                        onError: (file, error) => {
                            store.updateFileState(file, {
                                error: error.message ?? 'Upload failed',
                                status: 'error',
                            })
                        },
                        onProgress,
                        onSuccess: file => {
                            store.updateFileState(file, {
                                progress: 100,
                                status: 'success',
                            })
                        },
                    })
                } else {
                    for (const file of files) {
                        store.updateFileState(file, {
                            progress: 100,
                            status: 'success',
                        })
                    }
                }
            } catch (error) {
                const errorMessage =
                    error instanceof Error ? error.message : 'Upload failed'
                for (const file of files) {
                    store.updateFileState(file, {
                        error: errorMessage,
                        status: 'error',
                    })
                }
            }
        },
        [store, propsRef, onProgress]
    )

    const onFilesChange = React.useCallback(
        (originalFiles: File[]) => {
            if (disabled) return

            let filesToProcess = [...originalFiles]
            let invalid = false

            if (maxFiles) {
                const currentCount = store.state.files.size
                const remainingSlotCount = Math.max(0, maxFiles - currentCount)

                if (remainingSlotCount < filesToProcess.length) {
                    const rejectedFiles =
                        filesToProcess.slice(remainingSlotCount)
                    invalid = true

                    filesToProcess = filesToProcess.slice(0, remainingSlotCount)

                    for (const file of rejectedFiles) {
                        const validationMessage =
                            propsRef.current.onFileValidate?.(file)
                        const rejectionMessage = validationMessage
                            ? validationMessage
                            : `Maximum ${maxFiles} files allowed`

                        propsRef.current.onFileReject?.(file, rejectionMessage)
                    }
                }
            }

            const acceptedFiles: File[] = []
            const rejectedFiles: { file: File; message: string }[] = []

            for (const file of filesToProcess) {
                let rejected = false
                let rejectionMessage = ''

                if (propsRef.current.onFileValidate) {
                    const validationMessage =
                        propsRef.current.onFileValidate(file)
                    if (validationMessage) {
                        rejectionMessage = validationMessage
                        propsRef.current.onFileReject?.(file, rejectionMessage)
                        rejected = true
                        invalid = true
                        continue
                    }
                }

                if (acceptTypes) {
                    const fileType = file.type
                    const fileExtension = `.${file.name.split('.').pop()}`

                    if (
                        !acceptTypes.some(
                            type =>
                                type === fileType ||
                                type === fileExtension ||
                                (type.includes('/*') &&
                                    fileType.startsWith(
                                        type.replace('/*', '/')
                                    ))
                        )
                    ) {
                        rejectionMessage = 'File type not accepted'
                        propsRef.current.onFileReject?.(file, rejectionMessage)
                        rejected = true
                        invalid = true
                    }
                }

                if (maxSize && file.size > maxSize) {
                    rejectionMessage = 'File too large'
                    propsRef.current.onFileReject?.(file, rejectionMessage)
                    rejected = true
                    invalid = true
                }

                if (!rejected) {
                    acceptedFiles.push(file)
                } else {
                    rejectedFiles.push({ file, message: rejectionMessage })
                }
            }

            if (invalid) {
                store.set('invalid', invalid)
                invalidTimeout.start(2000, () => {
                    store.set('invalid', false)
                })
            }

            if (acceptedFiles.length > 0) {
                store.commitFiles([
                    ...store.state.files.keys(),
                    ...acceptedFiles,
                ])

                if (propsRef.current.onAccept) {
                    propsRef.current.onAccept(acceptedFiles)
                }

                for (const file of acceptedFiles) {
                    propsRef.current.onFileAccept?.(file)
                }

                if (propsRef.current.onUpload) {
                    requestAnimationFrame(() => {
                        void onFilesUpload(acceptedFiles)
                    })
                }
            }
        },
        [
            store,
            propsRef,
            invalidTimeout,
            onFilesUpload,
            maxFiles,
            acceptTypes,
            maxSize,
            disabled,
        ]
    )

    const onInputChange = React.useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const files = Array.from(event.target.files ?? [])
            onFilesChange(files)
            event.target.value = ''
        },
        [onFilesChange]
    )

    const contextValue = React.useMemo<FileUploadContextValue>(
        () => ({
            dir,
            disabled,
            dropzoneId,
            inputId,
            inputRef,
            labelId,
            listId,
            urlCache,
        }),
        [dropzoneId, inputId, listId, labelId, dir, disabled, urlCache]
    )

    const hasAriaLabel = Boolean(ariaLabel?.trim())
    const RootPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <StoreContext.Provider value={store}>
            <FileUploadContext.Provider value={contextValue}>
                <RootPrimitive
                    data-disabled={disabled ? '' : undefined}
                    data-slot="file-upload"
                    dir={dir}
                    {...rootProps}
                    className={cn('relative flex flex-col gap-2', className)}>
                    {children}
                    <input
                        accept={accept}
                        aria-describedby={dropzoneId}
                        aria-label={hasAriaLabel ? ariaLabel : undefined}
                        aria-labelledby={hasAriaLabel ? undefined : labelId}
                        className="sr-only"
                        disabled={disabled}
                        id={inputId}
                        multiple={multiple}
                        name={name}
                        onChange={onInputChange}
                        ref={inputRef}
                        required={required}
                        tabIndex={-1}
                        type="file"
                    />
                    {!hasAriaLabel && (
                        <div className="sr-only" id={labelId}>
                            {label ?? 'File upload'}
                        </div>
                    )}
                </RootPrimitive>
            </FileUploadContext.Provider>
        </StoreContext.Provider>
    )
}

function FileUploadDropzone(props: FileUploadDropzoneProps) {
    const {
        asChild,
        className,
        onClick: onClickProp,
        onDragEnter: onDragEnterProp,
        onDragLeave: onDragLeaveProp,
        onDragOver: onDragOverProp,
        onDrop: onDropProp,
        onKeyDown: onKeyDownProp,
        onPaste: onPasteProp,
        ...dropzoneProps
    } = props

    const context = useFileUploadContext(DROPZONE_NAME)
    const store = useStoreContext(DROPZONE_NAME)
    const dragOver = useStore(store, selectors.dragOver)
    const invalid = useStore(store, selectors.invalid)

    const propsRef = useValueAsRef({
        onClick: onClickProp,
        onDragEnter: onDragEnterProp,
        onDragLeave: onDragLeaveProp,
        onDragOver: onDragOverProp,
        onDrop: onDropProp,
        onKeyDown: onKeyDownProp,
        onPaste: onPasteProp,
    })

    const onClick = React.useCallback(
        (event: React.MouseEvent<HTMLDivElement>) => {
            propsRef.current.onClick?.(event)

            if (event.defaultPrevented) return

            const target = event.target

            const isFromTrigger =
                target instanceof HTMLElement &&
                target.closest('[data-slot="file-upload-trigger"]')

            if (!isFromTrigger) {
                context.inputRef.current?.click()
            }
        },
        [context.inputRef, propsRef]
    )

    const onDragOver = React.useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            propsRef.current.onDragOver?.(event)

            if (event.defaultPrevented) return

            event.preventDefault()
            store.set('dragOver', true)
        },
        [store, propsRef]
    )

    const onDragEnter = React.useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            propsRef.current.onDragEnter?.(event)

            if (event.defaultPrevented) return

            event.preventDefault()
            store.set('dragOver', true)
        },
        [store, propsRef]
    )

    const onDragLeave = React.useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            propsRef.current.onDragLeave?.(event)

            if (event.defaultPrevented) return

            const relatedTarget = event.relatedTarget
            if (
                relatedTarget instanceof Element &&
                contains(event.currentTarget, relatedTarget)
            ) {
                return
            }

            event.preventDefault()
            store.set('dragOver', false)
        },
        [store, propsRef]
    )

    const onDrop = React.useCallback(
        (event: React.DragEvent<HTMLDivElement>) => {
            propsRef.current.onDrop?.(event)

            if (event.defaultPrevented) return

            event.preventDefault()
            store.set('dragOver', false)

            const files = Array.from(event.dataTransfer.files)
            const inputElement = context.inputRef.current
            if (!inputElement) return

            setInputFiles(inputElement, files)
        },
        [store, context.inputRef, propsRef]
    )

    const onPaste = React.useCallback(
        (event: React.ClipboardEvent<HTMLDivElement>) => {
            propsRef.current.onPaste?.(event)

            if (event.defaultPrevented) return

            event.preventDefault()
            store.set('dragOver', false)

            const items = event.clipboardData?.items
            if (!items) return

            const files: File[] = []
            for (const item of Array.from(items)) {
                if (item.kind === 'file') {
                    const file = item.getAsFile()
                    if (file) {
                        files.push(file)
                    }
                }
            }

            if (files.length === 0) return

            const inputElement = context.inputRef.current
            if (!inputElement) return

            setInputFiles(inputElement, files)
        },
        [store, context.inputRef, propsRef]
    )

    const onKeyDown = React.useCallback(
        (event: React.KeyboardEvent<HTMLDivElement>) => {
            propsRef.current.onKeyDown?.(event)

            if (
                !event.defaultPrevented &&
                (event.key === 'Enter' || event.key === ' ')
            ) {
                event.preventDefault()
                context.inputRef.current?.click()
            }
        },
        [context.inputRef, propsRef]
    )

    const DropzonePrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <DropzonePrimitive
            aria-controls={`${context.inputId} ${context.listId}`}
            aria-disabled={context.disabled}
            aria-invalid={invalid}
            data-disabled={context.disabled ? '' : undefined}
            data-dragging={dragOver ? '' : undefined}
            data-invalid={invalid ? '' : undefined}
            data-slot="file-upload-dropzone"
            dir={context.dir}
            id={context.dropzoneId}
            role="region"
            tabIndex={context.disabled ? undefined : 0}
            {...dropzoneProps}
            className={cn(
                'relative flex flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed p-6 transition-colors outline-none select-none hover:bg-accent/30 focus-visible:border-ring/50 data-dragging:border-primary/30 data-dragging:bg-accent/30 data-invalid:border-destructive data-invalid:ring-destructive/20 data-disabled:pointer-events-none',
                className
            )}
            onClick={onClick}
            onDragEnter={onDragEnter}
            onDragLeave={onDragLeave}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onKeyDown={onKeyDown}
            onPaste={onPaste}
        />
    )
}

function FileUploadList(props: FileUploadListProps) {
    const {
        asChild,
        className,
        forceMount,
        orientation = 'vertical',
        ...listProps
    } = props

    const context = useFileUploadContext(LIST_NAME)
    const store = useStoreContext(LIST_NAME)
    const fileCount = useStore(store, selectors.fileCount)
    const shouldRender = (forceMount ?? false) || fileCount > 0

    if (!shouldRender) return null

    const ListPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <ListPrimitive
            aria-orientation={orientation}
            data-orientation={orientation}
            data-slot="file-upload-list"
            data-state={shouldRender ? 'active' : 'inactive'}
            dir={context.dir}
            id={context.listId}
            role="list"
            {...listProps}
            className={cn(
                'flex flex-col gap-2 data-[state=active]:animate-in data-[state=active]:fade-in-0 data-[state=active]:slide-in-from-top-2 data-[state=inactive]:animate-out data-[state=inactive]:fade-out-0 data-[state=inactive]:slide-out-to-top-2',
                orientation === 'horizontal' &&
                    'flex-row overflow-x-auto p-1.5',
                className
            )}
        />
    )
}

function FileUploadTrigger(props: FileUploadTriggerProps) {
    const { asChild, onClick: onClickProp, ...triggerProps } = props

    const context = useFileUploadContext(TRIGGER_NAME)

    const propsRef = useValueAsRef({
        onClick: onClickProp,
    })

    const onClick = React.useCallback(
        (event: React.MouseEvent<HTMLButtonElement>) => {
            propsRef.current.onClick?.(event)

            if (event.defaultPrevented) return

            context.inputRef.current?.click()
        },
        [context.inputRef, propsRef]
    )

    const TriggerPrimitive = asChild ? SlotPrimitive.Slot : 'button'

    return (
        <TriggerPrimitive
            aria-controls={context.inputId}
            data-disabled={context.disabled ? '' : undefined}
            data-slot="file-upload-trigger"
            type="button"
            {...triggerProps}
            disabled={context.disabled}
            onClick={onClick}
        />
    )
}

function setInputFiles(input: HTMLInputElement, files: File[]) {
    const dataTransfer = new DataTransfer()
    for (const file of files) {
        dataTransfer.items.add(file)
    }

    input.files = dataTransfer.files
    input.dispatchEvent(new Event('change', { bubbles: true }))
}

function useFileUploadContext(consumerName: string) {
    const context = React.useContext(FileUploadContext)
    if (!context) {
        throw new Error(
            `\`${consumerName}\` must be used within \`${ROOT_NAME}\``
        )
    }
    return context
}

const FileUploadItemContext =
    React.createContext<FileUploadItemContextValue | null>(null)

interface FileUploadClearProps extends React.ComponentProps<'button'> {
    asChild?: boolean
    forceMount?: boolean
}

interface FileUploadItemDeleteProps extends React.ComponentProps<'button'> {
    asChild?: boolean
}

interface FileUploadItemMetadataProps extends React.ComponentProps<'div'> {
    asChild?: boolean
    size?: 'default' | 'sm'
}

interface FileUploadItemPreviewProps extends React.ComponentProps<'div'> {
    asChild?: boolean
    render?: (file: File, fallback: () => React.ReactNode) => React.ReactNode
}

interface FileUploadItemProgressProps extends React.ComponentProps<'div'> {
    asChild?: boolean
    forceMount?: boolean
    size?: number
    variant?: 'circular' | 'fill' | 'linear'
}

interface FileUploadItemProps extends React.ComponentProps<'div'> {
    asChild?: boolean
    value: File
}

function FileUploadClear(props: FileUploadClearProps) {
    const {
        asChild,
        disabled,
        forceMount,
        onClick: onClickProp,
        ...clearProps
    } = props

    const context = useFileUploadContext(CLEAR_NAME)
    const store = useStoreContext(CLEAR_NAME)
    const fileCount = useStore(store, selectors.fileCount)

    const isDisabled = (disabled ?? false) || context.disabled

    const onClick = React.useCallback(
        (event: React.MouseEvent<HTMLButtonElement>) => {
            onClickProp?.(event)

            if (event.defaultPrevented) return

            store.commitFiles([])
            store.set('invalid', false)
        },
        [store, onClickProp]
    )

    const shouldRender = (forceMount ?? false) || fileCount > 0

    if (!shouldRender) return null

    const ClearPrimitive = asChild ? SlotPrimitive.Slot : 'button'

    return (
        <ClearPrimitive
            aria-controls={context.listId}
            data-disabled={isDisabled ? '' : undefined}
            data-slot="file-upload-clear"
            type="button"
            {...clearProps}
            disabled={isDisabled}
            onClick={onClick}
        />
    )
}
function FileUploadItem(props: FileUploadItemProps) {
    const { asChild, className, value, ...itemProps } = props

    const id = React.useId()
    const statusId = `${id}-status`
    const nameId = `${id}-name`
    const sizeId = `${id}-size`
    const messageId = `${id}-message`

    const context = useFileUploadContext(ITEM_NAME)
    const store = useStoreContext(ITEM_NAME)
    const fileState = useStore(store, selectors.fileState, value)
    const fileCount = useStore(store, selectors.fileCount)
    const fileIndex = useStore(store, selectors.fileIndex, value)

    const itemContext = React.useMemo(
        () => ({
            fileState,
            id,
            messageId,
            nameId,
            sizeId,
            statusId,
        }),
        [id, fileState, statusId, nameId, sizeId, messageId]
    )

    if (!fileState) return null

    const statusText = fileState.error
        ? `Error: ${fileState.error}`
        : fileState.status === 'uploading'
          ? `Uploading: ${fileState.progress}% complete`
          : fileState.status === 'success'
            ? 'Upload complete'
            : 'Ready to upload'

    const ItemPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <FileUploadItemContext.Provider value={itemContext}>
            <ItemPrimitive
                aria-describedby={`${nameId} ${sizeId} ${statusId} ${
                    fileState.error ? messageId : ''
                }`}
                aria-labelledby={nameId}
                aria-posinset={fileIndex}
                aria-setsize={fileCount}
                data-slot="file-upload-item"
                dir={context.dir}
                id={id}
                role="listitem"
                {...itemProps}
                className={cn(
                    'relative flex items-center gap-2.5 rounded-md border p-3',
                    className
                )}>
                {props.children}
                <span className="sr-only" id={statusId}>
                    {statusText}
                </span>
            </ItemPrimitive>
        </FileUploadItemContext.Provider>
    )
}

function FileUploadItemDelete(props: FileUploadItemDeleteProps) {
    const { asChild, onClick: onClickProp, ...deleteProps } = props

    const store = useStoreContext(ITEM_DELETE_NAME)
    const itemContext = useFileUploadItemContext(ITEM_DELETE_NAME)

    const onClick = React.useCallback(
        (event: React.MouseEvent<HTMLButtonElement>) => {
            onClickProp?.(event)

            if (!itemContext.fileState || event.defaultPrevented) return

            const removedFile = itemContext.fileState.file
            store.commitFiles(
                [...store.state.files.keys()].filter(
                    file => file !== removedFile
                )
            )
        },
        [store, itemContext.fileState, onClickProp]
    )

    if (!itemContext.fileState) return null

    const ItemDeletePrimitive = asChild ? SlotPrimitive.Slot : 'button'

    return (
        <ItemDeletePrimitive
            aria-controls={itemContext.id}
            aria-describedby={itemContext.nameId}
            data-slot="file-upload-item-delete"
            type="button"
            {...deleteProps}
            onClick={onClick}
        />
    )
}

function FileUploadItemMetadata(props: FileUploadItemMetadataProps) {
    const {
        asChild,
        children,
        className,
        size = 'default',
        ...metadataProps
    } = props

    const context = useFileUploadContext(ITEM_METADATA_NAME)
    const itemContext = useFileUploadItemContext(ITEM_METADATA_NAME)

    if (!itemContext.fileState) return null

    const ItemMetadataPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <ItemMetadataPrimitive
            data-slot="file-upload-metadata"
            dir={context.dir}
            {...metadataProps}
            className={cn('flex min-w-0 flex-1 flex-col', className)}>
            {children ?? (
                <>
                    <span
                        className={cn(
                            'truncate text-sm font-medium',
                            size === 'sm' &&
                                'text-[13px] leading-snug font-normal'
                        )}
                        id={itemContext.nameId}>
                        {itemContext.fileState.file.name}
                    </span>
                    <span
                        className={cn(
                            'truncate text-xs text-muted-foreground',
                            size === 'sm' && 'text-[11px] leading-snug'
                        )}
                        id={itemContext.sizeId}>
                        {formatBytes(itemContext.fileState.file.size)}
                    </span>
                    {itemContext.fileState.error && (
                        <span
                            className="text-xs text-destructive"
                            id={itemContext.messageId}>
                            {itemContext.fileState.error}
                        </span>
                    )}
                </>
            )}
        </ItemMetadataPrimitive>
    )
}

function FileUploadItemPreview(props: FileUploadItemPreviewProps) {
    const { asChild, children, className, render, ...previewProps } = props

    const itemContext = useFileUploadItemContext(ITEM_PREVIEW_NAME)
    const context = useFileUploadContext(ITEM_PREVIEW_NAME)

    const getDefaultRender = React.useCallback(
        (file: File) => {
            if (itemContext.fileState?.file.type.startsWith('image/')) {
                let url = context.urlCache.get(file)
                if (!url) {
                    url = URL.createObjectURL(file)
                    context.urlCache.set(file, url)
                }

                return (
                    <img
                        alt={file.name}
                        className="size-full object-cover"
                        src={url}
                    />
                )
            }

            return getFileIcon(file)
        },
        [itemContext.fileState?.file.type, context.urlCache]
    )

    const onPreviewRender = React.useCallback(
        (file: File) => {
            if (render) {
                return render(file, () => getDefaultRender(file))
            }

            return getDefaultRender(file)
        },
        [render, getDefaultRender]
    )

    if (!itemContext.fileState) return null

    const ItemPreviewPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    return (
        <ItemPreviewPrimitive
            aria-labelledby={itemContext.nameId}
            data-slot="file-upload-preview"
            {...previewProps}
            className={cn(
                'relative flex size-10 shrink-0 items-center justify-center overflow-hidden rounded border bg-accent/50 [&>svg]:size-6',
                className
            )}>
            {onPreviewRender(itemContext.fileState.file)}
            {children}
        </ItemPreviewPrimitive>
    )
}

function FileUploadItemProgress(props: FileUploadItemProgressProps) {
    const {
        asChild,
        className,
        forceMount,
        size = 40,
        variant = 'linear',
        ...progressProps
    } = props

    const itemContext = useFileUploadItemContext(ITEM_PROGRESS_NAME)

    if (!itemContext.fileState) return null

    const shouldRender =
        (forceMount ?? false) || itemContext.fileState.progress !== 100

    if (!shouldRender) return null

    const ItemProgressPrimitive = asChild ? SlotPrimitive.Slot : 'div'

    switch (variant) {
        case 'circular': {
            const circumference = 2 * Math.PI * ((size - 4) / 2)
            const strokeDashoffset =
                circumference -
                (itemContext.fileState.progress / 100) * circumference

            return (
                <ItemProgressPrimitive
                    aria-labelledby={itemContext.nameId}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={itemContext.fileState.progress}
                    aria-valuetext={`${itemContext.fileState.progress}%`}
                    data-slot="file-upload-progress"
                    role="progressbar"
                    {...progressProps}
                    className={cn(
                        'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
                        className
                    )}>
                    <svg
                        className="-rotate-90 transform"
                        fill="none"
                        height={size}
                        stroke="currentColor"
                        viewBox={`0 0 ${size} ${size}`}
                        width={size}>
                        <circle
                            className="text-primary/20"
                            cx={size / 2}
                            cy={size / 2}
                            r={(size - 4) / 2}
                            strokeWidth="2"
                        />
                        <circle
                            className="text-primary transition-[stroke-dashoffset] duration-300 ease-linear"
                            cx={size / 2}
                            cy={size / 2}
                            r={(size - 4) / 2}
                            strokeDasharray={circumference}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap="round"
                            strokeWidth="2"
                        />
                    </svg>
                </ItemProgressPrimitive>
            )
        }

        case 'fill': {
            const progressPercentage = itemContext.fileState.progress
            const topInset = 100 - progressPercentage

            return (
                <ItemProgressPrimitive
                    aria-labelledby={itemContext.nameId}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={progressPercentage}
                    aria-valuetext={`${progressPercentage}%`}
                    data-slot="file-upload-progress"
                    role="progressbar"
                    {...progressProps}
                    className={cn(
                        'absolute inset-0 bg-primary/50 transition-[clip-path] duration-300 ease-linear',
                        className
                    )}
                    style={{
                        clipPath: `inset(${topInset}% 0% 0% 0%)`,
                    }}
                />
            )
        }

        default:
            return (
                <ItemProgressPrimitive
                    aria-labelledby={itemContext.nameId}
                    aria-valuemax={100}
                    aria-valuemin={0}
                    aria-valuenow={itemContext.fileState.progress}
                    aria-valuetext={`${itemContext.fileState.progress}%`}
                    data-slot="file-upload-progress"
                    role="progressbar"
                    {...progressProps}
                    className={cn(
                        'relative h-1.5 w-full overflow-hidden rounded-full bg-muted',
                        className
                    )}>
                    <div
                        className="h-full w-full flex-1 bg-primary transition-transform duration-300 ease-linear"
                        style={{
                            transform: `translateX(-${100 - itemContext.fileState.progress}%)`,
                        }}
                    />
                </ItemProgressPrimitive>
            )
    }
}

function useFileUploadItemContext(consumerName: string) {
    const context = React.useContext(FileUploadItemContext)
    if (!context) {
        throw new Error(
            `\`${consumerName}\` must be used within \`${ITEM_NAME}\``
        )
    }
    return context
}

export {
    FileUpload,
    FileUploadClear,
    FileUploadDropzone,
    FileUploadItem,
    FileUploadItemDelete,
    FileUploadItemMetadata,
    FileUploadItemPreview,
    FileUploadItemProgress,
    FileUploadList,
    type FileUploadProps,
    FileUploadTrigger,
    useFileUpload,
}
