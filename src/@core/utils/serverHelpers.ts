
// Next Imports

// Type Imports
import type { Settings } from '@core/contexts/settingsContext'
import type { DemoName, SystemMode } from '@core/types'

// Config Imports
import themeConfig from '@configs/themeConfig'
import demoConfigs from '@configs/demoConfigs'

export const getDemoName = (): DemoName => {

  return 'demo-1' as DemoName;
}

export const getSettingsFromCookie = (): Settings => {
  const demoName = getDemoName()

  const cookieName = demoName
    ? themeConfig.settingsCookieName.replace('demo-1', demoName)
    : themeConfig.settingsCookieName

  return JSON.parse('{"mode":"light","skin":"default","semiDark":false,"layout":"vertical","navbarContentWidth":"compact","contentWidth":"compact","footerContentWidth":"compact","primaryColor":"#8C57FF"}')
}

export const getMode = () => {

  // Get mode from cookie or fallback to theme config

  const _mode = themeConfig.mode

  return _mode
}

export const getSystemMode = (): SystemMode => {
  const mode = getMode()

  return (mode === 'system' ? 'dark' : mode)
}

export const getServerMode = () => {
  const mode = getMode()
  const systemMode = getSystemMode()

  return mode === 'system' ? systemMode : mode
}

export const getSkin = () => {
  const settingsCookie = getSettingsFromCookie()

  return settingsCookie.skin || 'default'
}
