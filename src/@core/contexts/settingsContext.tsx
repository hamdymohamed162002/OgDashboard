'use client'

// React Imports
import type { ReactNode } from 'react'
import { createContext, useMemo, useState } from 'react'

import { useEffect } from 'react';

// Type Imports
import type { Mode, Skin, Layout, LayoutComponentWidth, DemoName } from '@core/types'

// Config Imports
import themeConfig from '@configs/themeConfig'
import demoConfigs from '@configs/demoConfigs'
import primaryColorConfig from '@configs/primaryColorConfig'

// Hook Imports
import { useObjectCookie } from '@core/hooks/useObjectCookie'

// Settings type
export type Settings = {
  mode?: Mode
  skin?: Skin
  semiDark?: boolean
  layout?: Layout
  navbarContentWidth?: LayoutComponentWidth
  contentWidth?: LayoutComponentWidth
  footerContentWidth?: LayoutComponentWidth
  primaryColor?: string
  ContainersBackGround?: string
}

// UpdateSettingsOptions type
type UpdateSettingsOptions = {
  updateCookie?: boolean
}

// SettingsContextProps type
type SettingsContextProps = {
  settings: Settings
  updateSettings: (settings: Partial<Settings>, options?: UpdateSettingsOptions) => void
  isSettingsChanged: boolean
  resetSettings: () => void
  updatePageSettings: (settings: Partial<Settings>) => () => void
}

type Props = {
  children: ReactNode
  settingsCookie: Settings | null
  mode?: Mode
  demoName?: DemoName
}

// Initial Settings Context
export const SettingsContext = createContext<SettingsContextProps | null>(null)

// Settings Provider
export const SettingsProvider = (props: Props) => {
  const demoName = props.demoName || null
  const demoConfigurations = demoName ? demoConfigs[demoName] : {}

  // Initial Settings
  const initialSettings: Settings = {
    mode: 'light',
    layout: themeConfig.layout,
    semiDark: themeConfig.semiDark,

    navbarContentWidth: themeConfig.navbar.contentWidth,
    contentWidth: themeConfig.contentWidth,
    footerContentWidth: themeConfig.footer.contentWidth,
    primaryColor: process.env.NEXT_PUBLIC_PRIMARY_COLOR || '#3498db', // Updated primary color based on env
    ContainersBackGround: process.env.NEXT_PUBLIC_PRIMARY_CONTAINER_COLOR || '#3498db', // Updated primary color based on env

    ...(demoName && demoConfigurations)
  }

  const updatedInitialSettings = {
    ...initialSettings,
    mode: props.mode || (demoName && demoConfigurations.mode) || themeConfig.mode
  }


  useEffect(() => {
    if (initialSettings.primaryColor) {
      document.documentElement.style.setProperty('--mui-palette-primary-dark', initialSettings.primaryColor)
      document.documentElement.style.setProperty('--mui-palette-primary-main', initialSettings.primaryColor)

    }
  }, []); // Runs only when primaryColor changes


  useEffect(() => {
    if (initialSettings.mode) {
      localStorage.setItem("OG-mui-template-mode", initialSettings.mode)

    }
  }, [initialSettings.mode]); // Runs only when primaryColor changes




  // Cookies
  const [settingsCookie, updateSettingsCookie] = useObjectCookie<Settings>(
    demoName ? themeConfig.settingsCookieName.replace('demo-1', demoName) : themeConfig.settingsCookieName,
    JSON.stringify(props.settingsCookie) !== '{}' ? props.settingsCookie : updatedInitialSettings
  )

  // State
  const [_settingsState, _updateSettingsState] = useState<Settings>(
    JSON.stringify(settingsCookie) !== '{}' ? settingsCookie : updatedInitialSettings
  )

  const updateSettings = (settings: Partial<Settings>, options?: UpdateSettingsOptions) => {
    const { updateCookie = true } = options || {}

    _updateSettingsState(prev => {
      const newSettings = { ...prev, ...settings }

      if (newSettings.mode && newSettings.mode !== 'light') {
        newSettings.mode = 'light'
      }

      // Update CSS variable for primary color
      if (newSettings.primaryColor) {
        document.documentElement.style.setProperty('--mui-palette-primary-dark', newSettings.primaryColor)
      }

      // Update cookie if needed
      if (updateCookie) updateSettingsCookie(newSettings)

      return newSettings
    })
  }

  /**
   * Updates the settings for page with the provided settings object.
   * Updated settings won't be saved to cookie hence will be reverted once navigating away from the page.
   *
   * @param settings - The partial settings object containing the properties to update.
   * @returns A function to reset the page settings.
   *
   * @example
   * useEffect(() => {
   *     return updatePageSettings({ theme: 'dark' });
   * }, []);
   */
  const updatePageSettings = (settings: Partial<Settings>): (() => void) => {
    updateSettings(settings, { updateCookie: false })

    // Returns a function to reset the page settings
    return () => updateSettings(settingsCookie, { updateCookie: false })
  }

  const resetSettings = () => {
    updateSettings(initialSettings)
  }

  const isSettingsChanged = useMemo(
    () => JSON.stringify(initialSettings) !== JSON.stringify(_settingsState),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [_settingsState]
  )

  return (
    <SettingsContext.Provider
      value={{
        settings: _settingsState,
        updateSettings,
        isSettingsChanged,
        resetSettings,
        updatePageSettings
      }}
    >
      {props.children}
    </SettingsContext.Provider>
  )
}
