import {
    commonUserDeleteUserProfileImageMutation,
    commonUserUpdateUserMutation,
} from '@bishy/api'
import { notify } from '@bishy/dashboard'
import { apiErrorMessage } from '@bishy/dashboard/kit'
import { Button } from '@bishy/ui/components/button'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import imageCompression from 'browser-image-compression'
import { useRef } from 'react'

import { t } from '@/copy'
import { profileQuery } from '@/profileQuery'

const MAX_SIZE_MB = 0.5
const MAX_DIMENSION = 512
const DATA_URL_PREFIX = /^data:[^,]*,/u

export function ProfilePhoto({ url }: { url: string | undefined }) {
    const queryClient = useQueryClient()
    const input = useRef<HTMLInputElement>(null)
    const update = useMutation(commonUserUpdateUserMutation())
    const remove = useMutation(commonUserDeleteUserProfileImageMutation())
    const refresh = () => queryClient.invalidateQueries(profileQuery())
    const upload = async (file: File) => {
        try {
            const compressed = await imageCompression(file, {
                maxSizeMB: MAX_SIZE_MB,
                maxWidthOrHeight: MAX_DIMENSION,
                useWebWorker: false,
            })
            const dataUrl =
                await imageCompression.getDataUrlFromFile(compressed)
            await update.mutateAsync({
                body: { image: dataUrl.replace(DATA_URL_PREFIX, '') },
            })
            notify({
                message: t('customer.profile.photo.saved'),
                type: 'success',
            })
            await refresh()
        } catch (error) {
            notify({ message: apiErrorMessage(error), type: 'error' })
        }
    }
    return (
        <div className="flex items-center gap-4">
            {url ? (
                <img
                    alt={t('customer.profile.photo.label')}
                    className="size-20 rounded-full bg-muted object-cover"
                    height={80}
                    src={url}
                    width={80}
                />
            ) : null}
            <input
                accept="image/*"
                aria-label={t('customer.profile.photo.choose')}
                className="sr-only"
                onChange={event => {
                    const file = event.target.files?.[0]
                    if (file) void upload(file)
                    event.target.value = ''
                }}
                ref={input}
                type="file"
            />
            <Button
                onClick={() => {
                    input.current?.click()
                }}
                variant="outline">
                {url
                    ? t('customer.profile.photo.change')
                    : t('customer.profile.photo.choose')}
            </Button>
            {url ? (
                <Button
                    disabled={remove.isPending}
                    onClick={() => {
                        remove
                            .mutateAsync({})
                            .then(() => {
                                notify({
                                    message: t(
                                        'customer.profile.photo.removed'
                                    ),
                                    type: 'success',
                                })
                                return refresh()
                            })
                            .catch((error: unknown) => {
                                notify({
                                    message: apiErrorMessage(error),
                                    type: 'error',
                                })
                            })
                    }}
                    variant="ghost">
                    {t('customer.profile.photo.remove')}
                </Button>
            ) : null}
        </div>
    )
}
