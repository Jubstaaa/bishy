import { Route } from 'react-router'

import { CurrencyForm } from '@/pages/currencies/CurrencyForm'
import { CurrencyList } from '@/pages/currencies/CurrencyList'
import { CurrencyShow } from '@/pages/currencies/CurrencyShow'
import { FortuneWheelForm } from '@/pages/fortune-wheels/FortuneWheelForm'
import { FortuneWheelList } from '@/pages/fortune-wheels/FortuneWheelList'
import { FortuneWheelShow } from '@/pages/fortune-wheels/FortuneWheelShow'
import { SplashForm } from '@/pages/splashes/SplashForm'
import { SplashList } from '@/pages/splashes/SplashList'
import { SplashShow } from '@/pages/splashes/SplashShow'
import { UserFortuneWheelList } from '@/pages/user-fortune-wheels/UserFortuneWheelList'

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
