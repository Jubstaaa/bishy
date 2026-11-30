import { signOut } from '@bishy/auth'
import { useNavigate } from 'react-router'

import type { SessionServices } from '../app/services'

import { notify } from '../notify'
import { LOGIN_PATH } from './paths'

export function useSignOut({
    queryClient,
    session,
}: Pick<SessionServices, 'queryClient' | 'session'>): () => void {
    const navigate = useNavigate()
    return () => {
        void signOut({ queryClient, session }).then(error => {
            if (error)
                notify({
                    description: error.message,
                    message: error.name,
                    type: 'error',
                })
            else void navigate(LOGIN_PATH, { replace: true })
        })
    }
}
