import { lazyPage } from '@bishy/dashboard'
import { Route } from 'react-router'

const CurrencyForm = lazyPage(
    () => import('@/pages/currencies/CurrencyForm'),
    'CurrencyForm'
)
const CurrencyList = lazyPage(
    () => import('@/pages/currencies/CurrencyList'),
    'CurrencyList'
)
const CurrencyShow = lazyPage(
    () => import('@/pages/currencies/CurrencyShow'),
    'CurrencyShow'
)
const FortuneWheelForm = lazyPage(
    () => import('@/pages/fortune-wheels/FortuneWheelForm'),
    'FortuneWheelForm'
)
const FortuneWheelList = lazyPage(
    () => import('@/pages/fortune-wheels/FortuneWheelList'),
    'FortuneWheelList'
)
const FortuneWheelShow = lazyPage(
    () => import('@/pages/fortune-wheels/FortuneWheelShow'),
    'FortuneWheelShow'
)
const SplashForm = lazyPage(
    () => import('@/pages/splashes/SplashForm'),
    'SplashForm'
)
const SplashList = lazyPage(
    () => import('@/pages/splashes/SplashList'),
    'SplashList'
)
const SplashShow = lazyPage(
    () => import('@/pages/splashes/SplashShow'),
    'SplashShow'
)
const UserFortuneWheelList = lazyPage(
    () => import('@/pages/user-fortune-wheels/UserFortuneWheelList'),
    'UserFortuneWheelList'
)

export const appContentRoutes = (
    <>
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
