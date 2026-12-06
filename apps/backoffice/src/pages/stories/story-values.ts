import type {
    zEmployeeCreateStoryModel,
    zEmployeeUpdateStoryModel,
} from '@bishy/api/schemas'
import type { z } from 'zod'

export type StoryValues = z.infer<typeof zEmployeeCreateStoryModel> &
    z.infer<typeof zEmployeeUpdateStoryModel>
