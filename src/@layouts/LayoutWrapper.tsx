'use client'

// React Imports
import type { ReactElement } from 'react'

// Type Imports
import type { SystemMode } from '@core/types'

// Hook Imports
import { useSettings } from '@core/hooks/useSettings'
import useLayoutInit from '@core/hooks/useLayoutInit'

type LayoutWrapperProps = {
  systemMode: SystemMode
  verticalLayout: ReactElement
  horizontalLayout: ReactElement
}

const LayoutWrapper = (props: LayoutWrapperProps) => {
  // Props
  const { systemMode, verticalLayout, horizontalLayout } = props

  // Hooks
  const { settings } = useSettings()

  useLayoutInit(systemMode)

  // Check if user prefers horizontal layout
  const isHorizontalLayout = settings.layout === 'horizontal'

  // Return the layout based on the user's preference
  return (
    <div className='flex flex-col flex-auto' data-skin={settings.skin}>
      {isHorizontalLayout ? horizontalLayout : verticalLayout}
    </div>
  )
}

export default LayoutWrapper
