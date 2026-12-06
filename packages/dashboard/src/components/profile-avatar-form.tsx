import {
    commonUserDeleteUserProfileImageMutation,
    commonUserUpdateUserMutation,
} from '@bishy/api'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import {
    type QueryKey,
    useMutation,
    useQueryClient,
} from '@tanstack/react-query'
import { useState } from 'react'

import { t } from '../copy'
import { notify } from '../notify'
import { AvatarMenu } from './avatar-menu'
import { ConfirmDialog } from './confirm-dialog'
import { ImageCropDialog } from './image-crop-dialog'
import { imageUrlOf } from './image-url'

const AVATAR_MAX_SIDE = 512
const DATA_URL_PREFIX = /^data:[^,]*,/u

export function ProfileAvatarForm({
    imageUrl,
    name,
    profileQueryKey,
}: {
    imageUrl: unknown
    name: string
    profileQueryKey: QueryKey
}) {
    const queryClient = useQueryClient()
    const [file, setFile] = useState<File>()
    const [confirming, setConfirming] = useState(false)
    const upload = useMutation({
        ...commonUserUpdateUserMutation(),
        meta: { silent: true },
    })
    const remove = useMutation({
        ...commonUserDeleteUserProfileImageMutation(),
        meta: { silent: true },
    })
    const current = imageUrlOf(imageUrl)
    const run = async (action: () => Promise<unknown>, success: string) => {
        try {
            await action()
            await queryClient.invalidateQueries({ queryKey: profileQueryKey })
            notify({ message: success, type: 'success' })
        } catch {
            notify({
                message: t('dashboard.profile.avatar.error'),
                type: 'error',
            })
        }
    }
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <h2>{t('dashboard.profile.avatar.title')}</h2>
                </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
                <AvatarMenu
                    imageUrl={current}
                    name={name}
                    onPick={setFile}
                    onRemove={() => {
                        setConfirming(true)
                    }}
                />
                <p className="text-sm text-muted-foreground">
                    {t('dashboard.profile.avatar.hint')}
                </p>
                <ConfirmDialog
                    confirmLabel={t('dashboard.profile.avatar.remove')}
                    description={t(
                        'dashboard.profile.avatar.removeDescription'
                    )}
                    onConfirm={() => {
                        void run(
                            () => remove.mutateAsync({}),
                            t('dashboard.profile.avatar.removed')
                        )
                    }}
                    onOpenChange={setConfirming}
                    open={confirming}
                    title={t('dashboard.profile.avatar.removeTitle')}
                />
                <ImageCropDialog
                    aspect={1}
                    file={file}
                    isPending={upload.isPending}
                    key={file ? `${file.name}-${file.lastModified}` : 'none'}
                    maxSide={AVATAR_MAX_SIDE}
                    onClose={() => {
                        setFile(undefined)
                    }}
                    onCrop={dataUrl => {
                        void run(
                            () =>
                                upload.mutateAsync({
                                    body: {
                                        image: dataUrl.replace(
                                            DATA_URL_PREFIX,
                                            ''
                                        ),
                                    },
                                }),
                            t('dashboard.profile.avatar.saved')
                        ).then(() => {
                            setFile(undefined)
                        })
                    }}
                    round
                />
            </CardContent>
        </Card>
    )
}
