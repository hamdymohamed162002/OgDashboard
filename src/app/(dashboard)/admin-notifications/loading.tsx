'use client'
import { CircularProgress, Stack } from '@mui/material'

export default function Loading() {
  // You can add any UI inside Loading, including a Skeleton.
  return (
    <Stack alignItems={'center'} justifyContent={'center'} width={'100%'} height={'100%'}>
      <CircularProgress />
    </Stack>
  )
}
