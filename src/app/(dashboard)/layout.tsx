'use client'
// MUI Imports
import HorizontalFooter from '@components/layout/horizontal/Footer'
import Header from '@components/layout/horizontal/Header'
import VerticalFooter from '@components/layout/vertical/Footer'
import Navbar from '@components/layout/vertical/Navbar'
import Navigation from '@components/layout/vertical/Navigation'
import Providers from '@components/Providers'
import ScrollToTop from '@core/components/scroll-to-top'
import { getMode, getSkin, getSystemMode } from '@core/utils/serverHelpers'
import HorizontalLayout from '@layouts/HorizontalLayout'

import LayoutWrapper from '@layouts/LayoutWrapper'
import VerticalLayout from '@layouts/VerticalLayout'
import Button from '@mui/material/Button'

// Type Imports
import type { ChildrenType } from '@core/types'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { useSession } from 'next-auth/react'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'

const Layout = ({ children }: ChildrenType) => {
  // Vars
  const direction = 'ltr'
  const mode = getMode()
  const systemMode = getSystemMode()
  const skin = getSkin()

  const session = useSession()

  if (session) {
    // console.log(session);
    if (
      session &&
      'data' in session &&
      session.data &&
      'user' in session.data &&
      session.data.user &&
      'Token' in session.data.user
    ){

   localStorage.setItem('token', session.data?.user?.Token as string)
    }

  }
  if (session.status === 'unauthenticated') redirect('/login')
  return (
    <Providers direction={direction}>
      <LayoutWrapper
        systemMode={'light'}
        verticalLayout={
          <VerticalLayout
            navigation={<Navigation mode={mode} systemMode={'light'} skin={skin} />}
            navbar={<Navbar />}
            footer={<VerticalFooter />}
          >
            {session.status === 'loading' ? <BackdropLoader open={true} /> : children}
          </VerticalLayout>
        }
        horizontalLayout={
          <HorizontalLayout header={<Header />} footer={<HorizontalFooter />}>
            {session.status === 'loading' ? <BackdropLoader open={true} /> : children}
          </HorizontalLayout>
        }
      />
      <ScrollToTop className='mui-fixed'>
        <Button variant='contained' className='is-10 bs-10 rounded-full p-0 min-is-0 flex items-center justify-center'>
          <i className='ri-arrow-up-line' />
        </Button>
      </ScrollToTop>
    </Providers>
  )
}

export default Layout
