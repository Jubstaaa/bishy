import {
    brandUserGetUserProfileQueryKey,
    commonUserUpdateUserMutation,
} from '@bishy/api'
import { ImageFormField, notify, PendingButton } from '@bishy/dashboard'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from '@bishy/ui/components/card'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useForm, useWatch } from 'react-hook-form'

import { t } from '@/copy'

interface Values {
    image: string | undefined
    imageUrl: unknown
}

export function AvatarForm({ imageUrl }: { imageUrl: unknown }) {
    const queryClient = useQueryClient()
    const { mutateAsync } = useMutation({
        ...commonUserUpdateUserMutation(),
        meta: { silent: true },
    })
    const { control, formState, handleSubmit, reset } = useForm<Values>({
        defaultValues: { image: undefined, imageUrl },
    })
    const image = useWatch({ control, name: 'image' })
    const hasNewImage = Boolean(image) && !image?.startsWith('http')
    const submit = handleSubmit(async values => {
        try {
            await mutateAsync({ body: { image: values.image } })
            await queryClient.invalidateQueries({
                queryKey: brandUserGetUserProfileQueryKey(),
            })
            reset({ image: undefined, imageUrl })
            notify({
                message: t('merchant.profile.avatar.success'),
                type: 'success',
            })
        } catch {
            notify({
                message: t('merchant.profile.avatar.error'),
                type: 'error',
            })
        }
    })
    return (
        <Card>
            <CardHeader>
                <CardTitle>
                    <h2>{t('merchant.profile.avatar.current')}</h2>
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
                        label={t('merchant.profile.avatar.current')}
                        name="image"
                    />
                    <PendingButton
                        className="self-start"
                        disabled={!hasNewImage}
                        isPending={formState.isSubmitting}
                        type="submit">
                        {t('merchant.profile.avatar.submit')}
                    </PendingButton>
                </form>
            </CardContent>
        </Card>
    )
}
