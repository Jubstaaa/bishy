import { apiErrorMessage } from '@bishy/dashboard/kit'

export async function submitSecret<TVariables>(
    mutation: {
        mutateAsync: (variables: TVariables) => Promise<unknown>
        reset: () => void
    },
    variables: TVariables
): Promise<null | string> {
    try {
        await mutation.mutateAsync(variables)
        return null
    } catch (error) {
        return apiErrorMessage(error)
    } finally {
        mutation.reset()
    }
}
