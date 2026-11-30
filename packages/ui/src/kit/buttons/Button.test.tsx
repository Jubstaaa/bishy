import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Mail01 } from '@untitledui/icons'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { Button } from './Button'
import { ButtonUtility } from './ButtonUtility'
import { CloseButton } from './CloseButton'

describe('Button', () => {
    it('renders a button that does not submit by default', () => {
        render(<Button>Kaydet</Button>)

        expect(screen.getByRole('button', { name: 'Kaydet' })).toHaveProperty(
            'type',
            'button'
        )
    })

    it('calls onClick and ignores clicks while loading', async () => {
        const onClick = vi.fn()
        const { rerender } = render(<Button onClick={onClick}>Kaydet</Button>)
        await userEvent.click(screen.getByRole('button'))
        rerender(
            <Button isLoading onClick={onClick}>
                Kaydet
            </Button>
        )
        await userEvent.click(screen.getByRole('button'))

        expect(onClick).toHaveBeenCalledTimes(1)
    })

    it('renders a link when it receives an href', () => {
        render(<Button href="/musteriler">Müşteriler</Button>)

        expect(screen.getByRole('link', { name: 'Müşteriler' })).toBeTruthy()
    })

    it('has no axe violations in any colour', async () => {
        const { container } = render(
            <>
                <Button>Birincil</Button>
                <Button color="secondary" iconLeading={Mail01}>
                    İkincil
                </Button>
                <Button color="primary-destructive">Sil</Button>
                <Button color="link-color">Bağlantı</Button>
            </>
        )

        expect((await axe(container)).violations).toEqual([])
    })
})

describe('ButtonUtility', () => {
    it('labels the icon button with its tooltip text', () => {
        render(<ButtonUtility icon={Mail01} tooltip="E-posta gönder" />)

        expect(
            screen.getByRole('button', { name: 'E-posta gönder' })
        ).toBeTruthy()
    })
})

describe('CloseButton', () => {
    it('uses the label it is given', () => {
        render(<CloseButton label="Kapat" />)

        expect(screen.getByRole('button', { name: 'Kapat' })).toBeTruthy()
    })
})
