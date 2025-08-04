import React from 'react'
import { Control, Controller } from 'react-hook-form'
import { Editor } from 'react-draft-wysiwyg'
import { TextFieldProps } from '@mui/material'
import { useTheme } from '@mui/material/styles'

interface CustomRichboxFieldProps extends Omit<TextFieldProps, 'name' | 'value' | 'onChange' | 'onBlur'> {
  name: string
  control: Control<any>
  label: string
}

const CustomRichText: React.FC<CustomRichboxFieldProps> = ({ control, name }) => {
  const theme = useTheme()

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        return (
          <Editor
            editorStyle={{
              padding: '0px 10px 10px',
              height: '200px',
              backgroundColor: theme.palette.background.paper,
              color: theme.palette.text.primary,
              border: `1px solid ${theme.palette.divider}`
            }}
            toolbarStyle={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`
            }}
            wrapperStyle={{
              backgroundColor: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`
            }}
            editorState={field.value}
            wrapperClassName='wrapper-class'
            editorClassName='editor-class'
            onEditorStateChange={field.onChange}
          />
        )
      }}
    />
  )
}

export default CustomRichText
