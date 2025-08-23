'use client'

import { TextField, InputAdornment } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'

interface CustomSearchBarProps {
  placeholder?: string
  value: string
  onChange: (value: string) => void
  fullWidth?: boolean
  size?: 'small' | 'medium'
  className?: string
}

const CustomSearchBar = ({ 
  placeholder = 'Search', 
  value, 
  onChange, 
  fullWidth = false,
  size = 'medium',
  className = ''
}: CustomSearchBarProps) => {
  return (
    <TextField
      size={size}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      fullWidth={fullWidth}
      className={className}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon 
              sx={{ 
                color: '#92979E',
                width: '20px',
                height: '20px'
              }} 
            />
          </InputAdornment>
        ),
      }}
      sx={{
        width: fullWidth ? '100%' : '250px',
        '& .MuiOutlinedInput-root': {
          height: '48px',
          borderRadius: '6px',
          border: '1px solid #C9CCCF',
          padding: '12px 16px',
          '& fieldset': {
            border: 'none'
          },
          '&:hover fieldset': {
            border: 'none'
          },
          '&.Mui-focused fieldset': {
            border: 'none'
          },
          '& input': {
            fontFamily: 'Lato, sans-serif',
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '24px',
            color: '#303336',
            '&::placeholder': {
              color: '#A6ACB3',
              opacity: 1
            }
          }
        }
      }}
    />
  )
}

export default CustomSearchBar
