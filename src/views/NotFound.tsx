'use client'
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';


// Next Imports
// MUI Imports
// Type Imports
import type { Mode } from '@core/types'

// Component Imports
// Hook Imports
const NotFound = ({ mode }: { mode: Mode }) => {

  return (
    <div className='flex items-center justify-center min-bs-[100dvh] relative p-6 overflow-x-hidden'>
      <div className='flex items-center flex-col text-center gap-10'>
        <div className='flex flex-col gap-2 is-[90vw] sm:is-[unset]'>
          <Typography className='font-medium text-8xl' color='text.primary'>
            404
          </Typography>
          <Typography variant='h4'>Page Not Found ⚠️</Typography>
          <Typography>We couldn&#39;t find the page you are looking for.</Typography>
        </div>
        <Button href='/' component={Link} variant='contained'>
          Back to Home
        </Button>
      </div>
    </div>
  )
}

export default NotFound
