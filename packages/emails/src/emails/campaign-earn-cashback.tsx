import type { ReactElement } from 'react'

import { z } from 'zod'

import { Accent } from '../components/Accent'
import { Announcement } from '../components/Announcement'

export const schema = z.object({})

export default function EarnCashback(): ReactElement {
    return (
        <Announcement
            body={
                <>
                    <b>Kazandığın tutar doğrudan cüzdan bakiyene yansır.</b>
                    <br />
                    Dilediğin gibi harcayabilir, başka bir işlemde
                    kullanabilirsin.
                    <br />
                    <b>Üstelik herhangi bir alt veya üst limit olmadan.</b>
                    <br />
                    <Accent>
                        <b>bishy</b> ile harca, anında geri kazan.
                    </Accent>
                </>
            }
            bodySize={18}
            image={{
                path: 'e8cf7ca5-db89-4945-9b32-99df417ab6e4/833x1225.png',
                position: 'middle',
                width: 503,
            }}
            title={
                <>
                    Bishy Cüzdan ile yaptığın harcamalardan anında{' '}
                    <b>cashback</b> kazanırsın. Nasıl mı?
                </>
            }
            titleSize={20}
        />
    )
}
