import { Box, Button, IconButton, Typography } from '@mui/material'
import React, { useCallback, useEffect, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { Control, Controller } from 'react-hook-form'
import DeleteIcon from '@mui/icons-material/Delete'
import Image from 'next/image'

interface FileInputProps {
  name: string
  control: Control<any>
  rules?: Record<string, any>
  label?: string
  initialValue?: string | null
}

interface CustomField {
  onChange: (file: string) => void
  onBlur: () => void
  value: string
  ref: React.Ref<any>
}

const CustomFileInput = ({ name, control, rules, label, initialValue }: FileInputProps) => {
  const [preview, setPreview] = useState<string | null>(null)
  const [isInitialValueSet, setIsInitialValueSet] = useState<boolean>(false)

  const onDrop = useCallback((acceptedFiles: File[], field: CustomField) => {
    if (acceptedFiles.length > 0) {
      const file = acceptedFiles[0]
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = reader.result as string
        setPreview(base64)
        field.onChange(base64)
        setIsInitialValueSet(true)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const clearImage = (field: CustomField, event: React.MouseEvent) => {
    event.stopPropagation()
    setPreview(null)
    field.onChange('')
    setIsInitialValueSet(true)
  }

  useEffect(() => {
    if (!isInitialValueSet && initialValue) {
      setPreview(initialValue)
    }
  }, [initialValue, isInitialValueSet])

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        const { getRootProps, getInputProps } = useDropzone({
          onDrop: (acceptedFiles: File[]) => onDrop(acceptedFiles, field)
        })

        useEffect(() => {
          if (!isInitialValueSet && initialValue) {
            field.onChange(initialValue)
          }
        }, [initialValue, isInitialValueSet, field])

        return (
          <div>
            <Typography gutterBottom variant='h6'>
              {label}
            </Typography>
            <Box
              {...getRootProps()}
              sx={{
                border: '2px dashed',
                borderColor: fieldState.error ? '#FC4B51' : '#E6E7E9',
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
              <input {...getInputProps()} accept='image/*' />
              {preview ? (
                <>
                  <Image unoptimized src={preview} alt='Preview' width={100} height={100} />
                  <IconButton
                    onClick={event => clearImage(field, event)}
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
                  <Box className="my-2"> or </Box>
                  <Button variant='outlined' color='primary' >
                    Upload Image
                  </Button>
                  <Typography sx={{ color: '#00B1AE',marginTop:'8px',fontSize:'12px',fontWeight:'600' }}>Allowed SVG, PNG 34X34 px, Max size of 500KB</Typography>
                </>
              )}
            </Box>
            {fieldState.error && <Typography color='error'>{fieldState.error.message}</Typography>}
          </div>
        )
      }}
    />
  )
}

export default CustomFileInput
