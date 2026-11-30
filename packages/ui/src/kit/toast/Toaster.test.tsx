import { render, screen } from '@testing-library/react'
import { act } from 'react'
import { toast } from 'sonner'
import { describe, expect, it } from 'vitest'

import { Toaster } from './Toaster'

describe('Toaster', () => {
    it('labels its region with the text it is given and shows toasts', async () => {
        render(<Toaster label="Bildirimler" theme="light" />)
        act(() => {
            toast('Müşteri kaydedildi')
        })

        expect(await screen.findByText('Müşteri kaydedildi')).toBeTruthy()
        expect(screen.getByLabelText(/^Bildirimler/)).toBeTruthy()
    })
})
