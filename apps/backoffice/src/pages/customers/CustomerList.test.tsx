import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { useMockedApp } from '@/testing'

describe('customer list', () => {
    const app = useMockedApp()

    it('shows the first page from the API', async () => {
        app.mock.state.signedIn = true
        app.open('/customers')
        expect(await screen.findByText('musteri0@bishy.example')).toBeTruthy()
        expect(screen.getByText('45 kayıttan 1-20')).toBeTruthy()
    })
})
