import { http, type HttpHandler, HttpResponse } from 'msw'

import { type Guarded, notFound, pageOf, type Path } from './helpers'
import {
    productDetail,
    products,
    purchaseHistory,
    SPIN_RESULT_ID,
    storyCategories,
    wheelHistory,
    wheelItems,
} from './rewards-fixtures'

const NO_CONTENT = 204

export function rewardsHandlers(path: Path, guarded: Guarded): HttpHandler[] {
    return [
        http.get(path('/Customer/FortuneWheels'), () =>
            guarded(() => wheelItems)
        ),
        http.get(path('/Customer/UserFortuneWheels'), ({ request }) =>
            guarded(() => pageOf(wheelHistory, request))
        ),
        http.post(path('/Customer/UserFortuneWheels/Spin'), () =>
            guarded(() => SPIN_RESULT_ID)
        ),
        http.post(
            path('/Customer/UserFortuneWheels/AcceptAgreements'),
            () => new HttpResponse(null, { status: NO_CONTENT })
        ),
        http.get(path('/Customer/Products'), ({ request }) =>
            guarded(() => pageOf(products, request))
        ),
        http.get(path('/Customer/Products/PurchaseHistories'), ({ request }) =>
            guarded(() => pageOf(purchaseHistory, request))
        ),
        http.post(
            path('/Customer/Products/Buy'),
            () => new HttpResponse(null, { status: NO_CONTENT })
        ),
        http.get(path('/Customer/Products/:id'), ({ params }) => {
            const found = products.find(item => item.id === params.id)
            return found ? guarded(() => productDetail(found)) : notFound()
        }),
        http.get(path('/Customer/Stories'), () =>
            guarded(() => storyCategories)
        ),
        http.put(
            path('/Customer/Stories/Viewed/:id'),
            () => new HttpResponse(null, { status: NO_CONTENT })
        ),
        http.get(path('/Customer/ChangelogStories'), () => guarded(() => [])),
    ]
}
