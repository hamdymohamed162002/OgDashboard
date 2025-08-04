import { mapEnum } from '@/@core/utils/enumHelpers';
import { QuestionMode } from '@/configs/enums/questionsEnums';
import { Autocomplete, AutocompleteProps, TextField, TextFieldProps } from '@mui/material'
import React, { ChangeEvent } from 'react'

interface IProps extends Omit<AutocompleteProps<any, undefined, false, true>, 'options' | 'onChange' | 'getOptionKey' | 'getOptionLabel' | 'renderInput'> {
  textFieldProps?: TextFieldProps
  onChange: (event: ChangeEvent<any>) => void;
}
const options = mapEnum(QuestionMode, (value: any) => ({ id: QuestionMode[value], title: value }));

const GameModeDropdown = ({ textFieldProps = {}, onChange, limitTags = 1, ...props }: IProps) => {

  return (
    <Autocomplete
      {...props}
      options={options}
      getOptionLabel={(option: any) => option?.title}
      getOptionKey={(option: any) => option?.id}
      renderInput={(params) => (
        <TextField
          {...params}
          variant="outlined"
          label="Mode"
          {...textFieldProps}
        />
      )}
      limitTags={limitTags}
      onChange={(e, data: any[]) => {
        const event = {
          ...e,
          target: {
            // xor all the values in the array
            value: data.reduce((prev: number, curr: any) => prev | curr.id, 0),
            name: "gameMode"
          }
        }
        onChange(event)
      }}
      value={options.filter((option: any) => props.value ? +props.value & option.id : false)}
    />
  )
}

export default GameModeDropdown