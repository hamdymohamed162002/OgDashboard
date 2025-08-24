'use client'
// Component Imports
import Login from '@views/Login'

// Server Action Imports
import { getServerMode } from '@core/utils/serverHelpers'
import { Suspense } from 'react'
import BackdropLoader from '@/@core/components/mui/BackdropLoader'

// export const metadata: Metadata = {
//   title: 'Login',
//   description: 'Login to your account'
// }

const LoginPage = () => {
  // Vars
  const mode = getServerMode()

  return (
    <Suspense fallback={<BackdropLoader open />}>
      <Login mode={mode} />
    </Suspense>
  )
}

export default LoginPage
