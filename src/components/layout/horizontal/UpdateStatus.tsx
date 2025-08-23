'use client'

import React, { useState, useEffect } from 'react'
import { Box, Typography, IconButton } from '@mui/material'
import RefreshIcon from '@mui/icons-material/Refresh'

const UpdateStatus = () => {
  const [lastUpdateTime, setLastUpdateTime] = useState<string>('')

  useEffect(() => {
    // Set initial update time
    const now = new Date()
    const timeString = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
    setLastUpdateTime(`${timeString}`)
  }, [])

  const handleRefresh = () => {
    // Update the time when refresh is clicked
    const now = new Date()
    const timeString = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
    setLastUpdateTime(`${timeString}`)
    
    // You can add actual refresh logic here
    console.log('Refresh clicked at:', timeString)
  }

  const formatDate = (date: Date) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    
    if (date.toDateString() === today.toDateString()) {
      return 'today'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'yesterday'
    } else {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
    }
  }

  const getDisplayText = () => {
    if (!lastUpdateTime) return 'Update today at 9:15AM'
    
    const now = new Date()
    const updateDate = formatDate(now)
    return `Update ${updateDate} at ${lastUpdateTime}`
  }

  return (
    <Box
      sx={{
        width: '225px',
        height: '38px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 12px',
        cursor: 'pointer',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          borderColor: '#005a94',
          backgroundColor: '#f8f9fa',
        },
      }}
      onClick={handleRefresh}
    >
      <Typography
        variant="body2"
        sx={{
          color: '#303336',
          fontSize: '14px',
          fontWeight: 400,
          fontFamily: 'Lato, sans-serif',
        }}
      >
        {getDisplayText()}
      </Typography>
      <IconButton
        size="small"
        sx={{
          color: '#303336',
          padding: '4px',
          '&:hover': {
            backgroundColor: 'rgba(0, 113, 186, 0.1)',
          },
        }}
      >
        <RefreshIcon sx={{ fontSize: '18px' }} />
      </IconButton>
    </Box>
  )
}

export default UpdateStatus
