import {
    commonUserDeleteUserProfileImageMutation,
    commonUserUpdateUserMutation,
} from '@bishy/api'
import { Button } from '@bishy/ui/components/button'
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
import { useForm, useWatch } from 'react-hook-form'

import { t } from '../copy'
import { ImageFormField } from '../form/image-form-field'
import { notify } from '../notify'
import { ConfirmDialog } from './confirm-dialog'
import { PendingButton } from './pending-button'

interface Values {
    image: string | undefined
    imageUrl: unknown
}

export function ProfileAvatarForm({
    imageUrl,
    profileQueryKey,
}: {
    imageUrl: unknown
    profileQueryKey: QueryKey
}) {
    const queryClient = useQueryClient()
    const upload = useMutation({
        ...commonUserUpdateUserMutation(),
        meta: { silent: true },
    })
    const remove = useMutation({
        ...commonUserDeleteUserProfileImageMutation(),
        meta: { silent: true },
    })
    const { control, formState, handleSubmit, reset } = useForm<Values>({
        defaultValues: { image: undefined, imageUrl },
    })
    const image = useWatch({ control, name: 'image' })
    const hasNewImage = Boolean(image) && !image?.startsWith('http')
    const refresh = async () => {
        await queryClient.invalidateQueries({ queryKey: profileQueryKey })
        reset({ image: undefined, imageUrl })
    }
    const run = async (action: () => Promise<unknown>, success: string) => {
        try {
            await action()
            await refresh()
            notify({ message: success, type: 'success' })
        } catch {
            notify({
                message: t('dashboard.profile.avatar.error'),
                type: 'error',
            })
        }
    }
    const submit = handleSubmit(values =>
        run(
            () => upload.mutateAsync({ body: { image: values.image } }),
            t('dashboard.profile.avatar.saved')
        )
    )
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <h2>{t('dashboard.profile.avatar.title')}</h2>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form
                    className="flex max-w-sm flex-col gap-4"
                    onSubmit={event => {
                        void submit(event)
                    }}>
                    <ImageFormField
                        control={control}
                        label={t('dashboard.profile.avatar.title')}
                        name="image"
                    />
                    <div className="flex gap-2">
                        <PendingButton
                            disabled={!hasNewImage}
                            isPending={formState.isSubmitting}
                            type="submit">
                            {t('dashboard.profile.avatar.save')}
                        </PendingButton>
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
                            title={t('dashboard.profile.avatar.removeTitle')}>
                            <Button type="button" variant="outline">
                                {t('dashboard.profile.avatar.remove')}
                            </Button>
                        </ConfirmDialog>
                    </div>
                </form>
            </CardContent>
        </Card>
    )
}
