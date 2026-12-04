import { configure } from '@testing-library/react'
import { MotionGlobalConfig } from 'motion/react'

configure({ asyncUtilTimeout: 5000 })

MotionGlobalConfig.skipAnimations = true
