import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { describe, expect, it } from 'vitest'

import { API_URL, useMockedApp } from '@/testing'

interface Nested {
    id: string
}

const CASES = [
    {
        api: 'BankBins',
        field: 'bankId',
        nested: 'bank',
        page: 'bank-bins',
        state: 'bankBins',
    },
    {
        api: 'Brands',
        field: 'roleId',
        nested: 'role',
        page: 'brands',
        state: 'brands',
    },
    {
        api: 'Corporates',
        field: 'roleId',
        nested: 'role',
        page: 'corporates',
        password: 'dummy-value-1',
        state: 'corporates',
    },
    {
        api: 'Employees',
        field: 'roleId',
        nested: 'role',
        page: 'employees',
        state: 'employees',
    },
    {
        api: 'Organizations',
        field: 'organizationCategoryId',
        nested: 'organizationCategory',
        page: 'organizations',
        state: 'organizations',
    },
] as const

describe('edit forms', () => {
    const app = useMockedApp()

    it.each(CASES)(
        'sends the $field of the loaded $nested when $page is saved unchanged',
        async ({ api, field, nested, page, ...rest }) => {
            const { state } = rest
            const password = 'password' in rest ? rest.password : undefined
            const [row] = app.mock.state[state] as unknown as (Record<
                string,
                unknown
            > & { id: string })[]
            if (!row) throw new Error(`no ${state} fixture`)
            const { [field]: _flat, ...record } = row
            let body: Record<string, unknown> = {}
            app.server.use(
                http.get(`${API_URL}/Employee/${api}/:id`, () =>
                    HttpResponse.json(record)
                ),
                http.put(
                    `${API_URL}/Employee/${api}/:id`,
                    async ({ request }) => {
                        body = (await request.json()) as Record<string, unknown>
                        return new HttpResponse(null, { status: 204 })
                    }
                )
            )
            app.mock.state.signedIn = true
            app.open(`/${page}/edit/${row.id}`)
            await screen.findByRole('button', { name: 'Kaydet' })
            if (password)
                await userEvent.type(screen.getByLabelText('Şifre'), password)
            await userEvent.click(
                screen.getByRole('button', { name: 'Kaydet' })
            )

            await expect
                .poll(() => body[field])
                .toBe((row[nested] as Nested).id)
        }
    )
})
