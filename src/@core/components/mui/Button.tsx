import { Button, ButtonProps } from '@mui/material'
import React from 'react'

interface Props extends ButtonProps {
  classNames?: string;
}

const CustomButton = ({ children, variant = 'contained', color = 'primary', fullWidth = true, sx = { mb: 3.5 }, classNames = "", ...props }: Props) => {
  return (
    <Button fullWidth={fullWidth} sx={sx} variant={variant} color={color} type="submit" {...props} className={`text-nowrap ${classNames}`}>
      {children}
    </Button>
  )
}

export default CustomButton