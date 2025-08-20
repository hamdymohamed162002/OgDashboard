import { Box, Button, IconButton, Typography } from '@mui/material'
import React, { useCallback, useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import DeleteIcon from '@mui/icons-material/Delete'
import Image from 'next/image'

interface FileInputProps {
  label?: string
  value?: string | null
  onChange: (file: string | null) => void
  initialValue?: string | null
  error?: string
}

const CustomFileInputWithNoControl = ({ label, value, onChange, initialValue, error }: FileInputProps) => {
  const [preview, setPreview] = useState<string | null>(null)
  const [isInitialValueSet, setIsInitialValueSet] = useState<boolean>(false)

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0]
        const reader = new FileReader()
        reader.onloadend = () => {
          const base64 = reader.result as string
          setPreview(base64)
          onChange(base64)
          setIsInitialValueSet(true)
        }
        reader.readAsDataURL(file)
      }
    },
    [onChange]
  )

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { 'image/*': [] }
  })

  const clearImage = (event: React.MouseEvent) => {
    event.stopPropagation()
    setPreview(null)
    onChange(null)
    setIsInitialValueSet(true)
  }

  useEffect(() => {
    if (!isInitialValueSet && (initialValue || value)) {
      setPreview(initialValue || value || null)
    }
  }, [initialValue, value, isInitialValueSet])

  return (
    <div>
      {label && (
        <Typography gutterBottom variant='h6'>
          {label}
        </Typography>
      )}
      <Box
        {...getRootProps()}
        sx={{
          border: '2px dashed',
          borderColor: error ? '#FC4B51' : '#595571',
          padding: '20px',
          textAlign: 'center',
          position: 'relative',
          cursor: 'pointer',
          borderRadius: 1,
          height: 200,
          display: 'grid',
          placeItems: 'center'
        }}
      >
        <input {...getInputProps()} />
        {preview ? (
          <>
            <Image unoptimized src={preview} alt='Preview' width={100} height={100} />
            <IconButton
              onClick={clearImage}
              sx={{
                position: 'absolute',
                top: '10px',
                right: '10px',
                backgroundColor: 'red',
                color: 'white',
                '&:hover': {
                  backgroundColor: 'darkred'
                }
              }}
            >
              <DeleteIcon />
            </IconButton>
            <Button variant='outlined' color='warning'>
              Change Image
            </Button>
          </>
        ) : (
          <>
            <img src='/images/main/Upload.png' alt='Upload Placeholder' width={40} height={40} />
            <Typography>Drag and drop your image here</Typography>
            <Box className='my-2'> or </Box>
            <Button variant='outlined' color='primary'>
              Upload Image
            </Button>
            <Typography
              sx={{
                color: '#00B1AE',
                marginTop: '8px',
                fontSize: '12px',
                fontWeight: '600'
              }}
            >
              Allowed SVG, PNG 34X34 px, Max size of 500KB
            </Typography>
          </>
        )}
      </Box>
      {error && <Typography color='error'>{error}</Typography>}
    </div>
  )
}

export default CustomFileInputWithNoControl
