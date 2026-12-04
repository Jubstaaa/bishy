import { Route } from 'react-router'

import { ChangelogStoryForm } from '@/pages/changelog-stories/ChangelogStoryForm'
import { ChangelogStoryList } from '@/pages/changelog-stories/ChangelogStoryList'
import { ChangelogStoryShow } from '@/pages/changelog-stories/ChangelogStoryShow'
import { StoryForm } from '@/pages/stories/StoryForm'
import { StoryList } from '@/pages/stories/StoryList'
import { StoryShow } from '@/pages/stories/StoryShow'
import { StoryCategoryForm } from '@/pages/story-categories/StoryCategoryForm'
import { StoryCategoryList } from '@/pages/story-categories/StoryCategoryList'
import { StoryCategoryShow } from '@/pages/story-categories/StoryCategoryShow'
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
        <Route path="/stories">
            <Route element={<StoryList />} index />
            <Route element={<StoryForm mode="create" />} path="create" />
            <Route element={<StoryShow />} path="show/:id" />
            <Route element={<StoryForm mode="edit" />} path="edit/:id" />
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
        <Route path="/currencies">
            <Route element={<CurrencyList />} index />
            <Route element={<CurrencyForm mode="create" />} path="create" />
            <Route element={<CurrencyShow />} path="show/:id" />
            <Route element={<CurrencyForm mode="edit" />} path="edit/:id" />
        </Route>
    </>
)
