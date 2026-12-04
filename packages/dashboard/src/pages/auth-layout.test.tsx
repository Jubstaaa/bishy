import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { axe } from 'vitest-axe'

import { AuthLayout } from './auth-layout'

describe('AuthLayout', () => {
    it('shows the logo, the content and the legal line with the company name', () => {
        render(
            <AuthLayout subtitle="Bishy Yönetim" title="Giriş">
                <p>İçerik</p>
            </AuthLayout>
        )

        expect(screen.getByRole('img', { name: 'Bishy' })).toBeTruthy()
        expect(screen.getByRole('heading', { name: 'Giriş' })).toBeTruthy()
        expect(screen.getByText('İçerik')).toBeTruthy()
        expect(
            screen.getByText(
                `© ${new Date().getFullYear()} Bishy Yazılım Ticaret ve Sanayi Ltd. Tüm hakları saklıdır.`
            )
        ).toBeTruthy()
        expect(
            screen.getByRole('link', { name: 'KVKK Aydınlatma Metni' })
        ).toBeTruthy()
    })

    it('has no axe violations', async () => {
        const { container } = render(
            <AuthLayout description="Hesabınıza giriş yapın" title="Giriş">
                <p>İçerik</p>
            </AuthLayout>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})
