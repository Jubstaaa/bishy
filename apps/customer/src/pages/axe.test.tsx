import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { useMockedApp } from '@/testing'

describe('accessibility', () => {
    const app = useMockedApp()

    it('has no axe violations on the login page', async () => {
        app.open('/login')
        await screen.findByRole('heading', { name: 'Bishy hesabına giriş' })

        expect((await axe(document.body)).violations).toEqual([])
    })

    it.each([
        ['/', 'Merhaba, Elif', '₺24.580,75'],
        ['/cards', 'Kartlarım', 'Bishy Fiziksel Kart'],
        [
            '/cards/f1000000-0000-4000-8000-000000000001',
            'Bishy Sanal Kart',
            'ELIF YILMAZ',
        ],
        ['/transactions', 'İşlemler', 'Maaş'],
        ['/limits', 'Ücretler ve limitler', 'Para çıkışı'],
        ['/send', 'Para gönder', 'Mehmet Kaya'],
        ['/cashback', 'Kampanyalar', 'Kahve Dünyası'],
        ['/faq', 'Sıkça sorulan sorular', 'Cashback ne zaman hesabıma geçer?'],
        ['/profile', 'Profil', 'elif.yilmaz@example.com'],
        ['/menu', 'Menü', 'Limitler'],
        ['/transfers', 'Para Aktar', 'Para gönder'],
    ])('has no axe violations on %s', async (path, heading, content) => {
        app.mock.state.signedIn = true
        app.open(path)
        await screen.findByRole('heading', { name: heading })
        await screen.findAllByText(content)

        expect((await axe(document.body)).violations).toEqual([])
    })
})
