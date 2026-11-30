import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('instruments accessibility', () => {
    const app = useMockedApp()

    it.each([
        ['/cards/new', 'Kart oluştur', 'Bishy Fiziksel Kart'],
        ['/cards/activate', 'Fiziksel kartını aktive et', 'Aktive et'],
        [
            '/cards/f1000000-0000-4000-8000-000000000001',
            'Bishy Sanal Kart',
            'Kart ayarları',
        ],
        ['/bank-accounts', 'Banka hesaplarım', 'Garanti BBVA'],
        ['/bank-accounts/new', 'Banka hesabı ekle', 'Kaydet'],
        [
            '/bank-accounts/ba000000-0000-4000-8000-000000000001',
            'Banka hesabını düzenle',
            'Hesabı sil',
        ],
        ['/bank-cards', 'Banka/kredi kartlarım', '•••• 5678'],
        ['/bank-cards/new', 'Banka/kredi kartı ekle', 'Kaydet'],
        [
            '/bank-cards/bc000000-0000-4000-8000-000000000001',
            'Banka/kredi kartını düzenle',
            'Kartı sil',
        ],
    ])('has no axe violations on %s', async (path, heading, content) => {
        app.mock.state.signedIn = true
        app.open(path)
        await screen.findByRole('heading', { name: heading })
        await screen.findAllByText(content)

        expect((await axe(document.body)).violations).toEqual([])
    })
})
