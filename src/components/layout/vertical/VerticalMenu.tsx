'use client'

// MUI Imports
import { useTheme } from '@mui/material/styles'
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Chip,
  Divider,
  Stack,
  Typography,
  MenuItem
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'

// Third-party Imports
import PerfectScrollbar from 'react-perfect-scrollbar'

// Type Imports
import type { VerticalMenuContextProps } from '@menu/components/vertical-menu/Menu'

// Hook Imports
import useVerticalNav from '@menu/hooks/useVerticalNav'
import { useSettings } from '@core/hooks/useSettings'

// Style Imports
import menuItemStyles from '@core/styles/vertical/menuItemStyles'
import verticalMenuData from '@/configs/verticalMenuData'
import useAuthorization from '@/@core/hooks/useAuthorization'
import { useState, useTransition } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'
import Link from 'next/link'

type Props = {
  scrollMenu: (container: any, isPerfectScrollbar: boolean) => void
}

const VerticalMenu = ({ scrollMenu }: Props) => {
  // Hooks
  const theme = useTheme()
  const currentPath = usePathname()
  const verticalNavOptions = useVerticalNav()
  const { isBreakpointReached } = useVerticalNav()
  const { settings } = useSettings()
  const { isAuthorizedTo } = useAuthorization()
  const router = useRouter()

  const [isPending, startTransition] = useTransition()
  const [loading, setLoading] = useState(false)
  const [expanded, setExpanded] = useState<string | false>(false)

  const handleClick = (href: string) => {
    setLoading(true)
    startTransition(() => {
      router.push(href)
      setLoading(false)
    })
  }

  const handleAccordionChange = (panel: string) => (_event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false)
  }

  const ScrollWrapper = isBreakpointReached ? 'div' : PerfectScrollbar

  const menuData = verticalMenuData().filter(x => (x.permission !== undefined ? isAuthorizedTo(x.permission) : true))

  return (
    <>
      <BackdropLoader open={loading || isPending} />
      <ScrollWrapper
        {...(isBreakpointReached
          ? {
              className: 'bs-full overflow-y-auto overflow-x-hidden',
              onScroll: container => scrollMenu(container, false)
            }
          : {
              options: { wheelPropagation: false, suppressScrollX: true },
              onScrollY: container => scrollMenu(container, true)
            })}
      >
        {menuData.map((item: any, index: any) => {
          // Check permissions for all nested items
          const hasVisibleNestedItems = item.nestedItems?.some((nestedItem: any) => {
            return !nestedItem.permission || isAuthorizedTo(nestedItem.permission)
          })

          if (!hasVisibleNestedItems) {

            return <Link key={index} href={item.href} style={{
                  display: 'flex',
                  alignItems: 'center',
                  paddingInline: 10,
                  paddingBlock: 12

                  ,boxShadow: 'none'
                  ,borderRadius:' 0px 50px 50px 0px',
                  gap: '12px',
                  marginBottom:"10px",
                   background: currentPath === item.href || currentPath.startsWith(item.href + '/') ? '#0071BA' : '#8A8D9329',
                   color: currentPath === item.href || currentPath.startsWith(item.href + '/') ? 'white' : theme.palette.mode === 'light' ? 'black' : 'white'
                }}>   <img
                          style={{
                            width:'22px',
                            height:'22px',
                            color: currentPath === item.href || currentPath.startsWith(item.href + '/')
                              ? 'white'
                              : theme.palette.mode === 'light'
                              ? 'black'
                              : 'white',
                                filter:
      currentPath === item.href || currentPath.startsWith(item.href + '/')
        ? 'brightness(0) invert(1)' // makes it white
        : theme.palette.mode === 'light'
        ? 'none' // keep original in light mode
        : 'invert(1)' // invert for dark mode if needed
                          }}
                          src={item.icon}
                        /> {item.label}</Link>
          }

          return (
            <Accordion
              key={index}
              expanded={expanded === `panel${index}`}
              onChange={handleAccordionChange(`panel${index}`)}
              sx={{ boxShadow: 'none !important', border: 'none', background: 'transparent' ,marginBottom: '8px' }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  px: 2,
                  py: 1,
                  background: '#8A8D9329'
                  ,boxShadow: 'none'
                  ,borderRadius:' 0px 50px 50px 0px',
                }}
              >

                <Typography>{item.label}</Typography>

              </AccordionSummary>
              <AccordionDetails sx={{ px: 0, py: 0 ,boxShadow: 'none'}}>
                {item.nestedItems?.map((nestedItem: any, indexInner: any) => {
                  const isActive =
                    nestedItem?.active?.some((element: string) => {
                      if (element.endsWith('/*')) {
                        const basePath = element.slice(0, -2)
                        return currentPath === basePath || currentPath.startsWith(basePath + '/')
                      } else {
                        return currentPath === element
                      }
                    }) || false

                  if (nestedItem.permission && !isAuthorizedTo(nestedItem.permission)) {
                    return null
                  }

                  return (
                    <MenuItem
                      key={`${index}.${indexInner}`}
                      style={{
                        borderRadius: isActive ? '0px 50px 50px 0px' : 'unset',
                        background: isActive ? '#0071BA' : 'unset',
                        marginTop:'5px'
                      }}
                      onClick={() => handleClick(nestedItem.href)}
                    >
                      <Stack direction={'row'} spacing={8} alignItems={'center'} width={'100%'}>
                        <img
                          style={{
                            color: isActive
                              ? 'white'
                              : theme.palette.mode === 'light'
                              ? 'black'
                              : 'white',
                                 filter:
     isActive
        ? 'brightness(0) invert(1)' // makes it white
        : theme.palette.mode === 'light'
        ? 'none' // keep original in light mode
        : 'invert(1)' // invert for dark mode if needed
                          }}
                          src={nestedItem.icon}
                        />
                        <button
                          style={{
                            backgroundColor: 'unset',
                            border: 0,
                            cursor: 'pointer',
                            color: isActive
                              ? 'white'
                              : theme.palette.mode === 'light'
                              ? 'black'
                              : 'white',
                            marginLeft: '6px',
                            width: '100%',
                            textAlign: 'left',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                          }}
                        >
                          {nestedItem.label}
                          {nestedItem.indicationNumber && (
                            <Chip size='small' label={nestedItem.indicationNumber} color='error' />
                          )}
                        </button>
                      </Stack>
                    </MenuItem>
                  )
                })}
              </AccordionDetails>
            </Accordion>
          )
        })}
      </ScrollWrapper>
    </>
  )
}

export default VerticalMenu
