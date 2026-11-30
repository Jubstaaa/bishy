import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Edit01 } from '@untitledui/icons'
import { describe, expect, it, vi } from 'vitest'
import { axe } from 'vitest-axe'

import { Dropdown } from './Dropdown'

const renderMenu = (onAction = vi.fn()) =>
    render(
        <Dropdown.Root>
            <Dropdown.DotsButton aria-label="İşlemler" />
            <Dropdown.Popover>
                <Dropdown.Menu onAction={onAction}>
                    <Dropdown.Item icon={Edit01} id="edit" label="Düzenle" />
                    <Dropdown.Separator />
                    <Dropdown.Item id="delete" label="Sil" />
                </Dropdown.Menu>
            </Dropdown.Popover>
        </Dropdown.Root>
    )

describe('Dropdown', () => {
    it('opens a menu and reports the chosen action', async () => {
        const onAction = vi.fn()
        renderMenu(onAction)
        await userEvent.click(screen.getByRole('button', { name: 'İşlemler' }))
        await userEvent.click(screen.getByRole('menuitem', { name: 'Düzenle' }))

        expect(onAction.mock.calls[0]?.[0]).toBe('edit')
    })

    it('has no axe violations while open', async () => {
        renderMenu()
        await userEvent.click(screen.getByRole('button', { name: 'İşlemler' }))

        expect((await axe(document.body)).violations).toEqual([])
    })
})
