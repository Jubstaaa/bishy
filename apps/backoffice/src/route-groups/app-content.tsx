import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CashbackForm = lazyPage(
    () => import('@/pages/cashbacks/cashback-form'),
    'CashbackForm'
)
const CashbackList = lazyPage(
    () => import('@/pages/cashbacks/cashback-list'),
    'CashbackList'
)
const CashbackShow = lazyPage(
    () => import('@/pages/cashbacks/cashback-show'),
    'CashbackShow'
)
const ChangelogStoryForm = lazyPage(
    () => import('@/pages/changelog-stories/changelog-story-form'),
    'ChangelogStoryForm'
)
const ChangelogStoryList = lazyPage(
    () => import('@/pages/changelog-stories/changelog-story-list'),
    'ChangelogStoryList'
)
const ChangelogStoryShow = lazyPage(
    () => import('@/pages/changelog-stories/changelog-story-show'),
    'ChangelogStoryShow'
)
const StoryForm = lazyPage(
    () => import('@/pages/stories/story-form'),
    'StoryForm'
)
const StoryList = lazyPage(
    () => import('@/pages/stories/story-list'),
    'StoryList'
)
const StoryShow = lazyPage(
    () => import('@/pages/stories/story-show'),
    'StoryShow'
)
const ProductStockForm = lazyPage(
    () => import('@/pages/product-stocks/product-stock-form'),
    'ProductStockForm'
)
const ProductStockList = lazyPage(
    () => import('@/pages/product-stocks/product-stock-list'),
    'ProductStockList'
)
const ProductStockShow = lazyPage(
    () => import('@/pages/product-stocks/product-stock-show'),
    'ProductStockShow'
)
const ProductForm = lazyPage(
    () => import('@/pages/products/product-form'),
    'ProductForm'
)
const ProductList = lazyPage(
    () => import('@/pages/products/product-list'),
    'ProductList'
)
const ProductShow = lazyPage(
    () => import('@/pages/products/product-show'),
    'ProductShow'
)
const StoryCategoryForm = lazyPage(
    () => import('@/pages/story-categories/story-category-form'),
    'StoryCategoryForm'
)
const StoryCategoryList = lazyPage(
    () => import('@/pages/story-categories/story-category-list'),
    'StoryCategoryList'
)
const StoryCategoryShow = lazyPage(
    () => import('@/pages/story-categories/story-category-show'),
    'StoryCategoryShow'
)
const CurrencyForm = lazyPage(
    () => import('@/pages/currencies/currency-form'),
    'CurrencyForm'
)
const CurrencyList = lazyPage(
    () => import('@/pages/currencies/currency-list'),
    'CurrencyList'
)
const CurrencyShow = lazyPage(
    () => import('@/pages/currencies/currency-show'),
    'CurrencyShow'
)
const FortuneWheelForm = lazyPage(
    () => import('@/pages/fortune-wheels/fortune-wheel-form'),
    'FortuneWheelForm'
)
const FortuneWheelList = lazyPage(
    () => import('@/pages/fortune-wheels/fortune-wheel-list'),
    'FortuneWheelList'
)
const FortuneWheelShow = lazyPage(
    () => import('@/pages/fortune-wheels/fortune-wheel-show'),
    'FortuneWheelShow'
)
const SplashForm = lazyPage(
    () => import('@/pages/splashes/splash-form'),
    'SplashForm'
)
const SplashList = lazyPage(
    () => import('@/pages/splashes/splash-list'),
    'SplashList'
)
const SplashShow = lazyPage(
    () => import('@/pages/splashes/splash-show'),
    'SplashShow'
)
const UserFortuneWheelList = lazyPage(
    () => import('@/pages/user-fortune-wheels/user-fortune-wheel-list'),
    'UserFortuneWheelList'
)

export const appContentRoutes = (
    <>
        <Route path="/cashbacks">
            <Route element={<CashbackList />} index />
            <Route element={<CashbackForm mode="create" />} path="create" />
            <Route element={<CashbackShow />} path="show/:id" />
            <Route element={<CashbackForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/changelog-stories">
            <Route element={<ChangelogStoryList />} index />
            <Route
                element={<ChangelogStoryForm mode="create" />}
                path="create"
            />
            <Route element={<ChangelogStoryShow />} path="show/:id" />
            <Route
                element={<ChangelogStoryForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/stories">
            <Route element={<StoryList />} index />
            <Route element={<StoryForm mode="create" />} path="create" />
            <Route element={<StoryShow />} path="show/:id" />
            <Route element={<StoryForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/product-stocks">
            <Route element={<ProductStockList />} index />
            <Route element={<ProductStockForm mode="create" />} path="create" />
            <Route element={<ProductStockForm mode="edit" />} path="edit/:id" />
            <Route element={<ProductStockShow />} path="show/:id" />
        </Route>
        <Route path="/products">
            <Route element={<ProductList />} index />
            <Route element={<ProductForm mode="create" />} path="create" />
            <Route element={<ProductForm mode="edit" />} path="edit/:id" />
            <Route element={<ProductShow />} path="show/:id" />
        </Route>
        <Route path="/story-categories">
            <Route element={<StoryCategoryList />} index />
            <Route
                element={<StoryCategoryForm mode="create" />}
                path="create"
            />
            <Route element={<StoryCategoryShow />} path="show/:id" />
            <Route
                element={<StoryCategoryForm mode="edit" />}
                path="edit/:id"
            />
        </Route>
        <Route path="/splashes">
            <Route element={<SplashList />} index />
            <Route element={<SplashForm mode="create" />} path="create" />
            <Route element={<SplashShow />} path="show/:id" />
            <Route element={<SplashForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route path="/fortune-wheels">
            <Route element={<FortuneWheelList />} index />
            <Route element={<FortuneWheelForm mode="create" />} path="create" />
            <Route element={<FortuneWheelShow />} path="show/:id" />
            <Route element={<FortuneWheelForm mode="edit" />} path="edit/:id" />
        </Route>
        <Route element={<UserFortuneWheelList />} path="/user-fortune-wheels" />
        <Route path="/currencies">
            <Route element={<CurrencyList />} index />
            <Route element={<CurrencyForm mode="create" />} path="create" />
            <Route element={<CurrencyShow />} path="show/:id" />
            <Route element={<CurrencyForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
