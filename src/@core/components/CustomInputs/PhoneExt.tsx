import React from 'react';
import Autocomplete, { AutocompleteProps } from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { Controller, Control } from 'react-hook-form';
import { Box, Typography } from '@mui/material';
import {countries } from '@/@core/components/CustomInputs/jsonData'
interface Country {
  name: string;
  flags: { png: string; svg: string };
  countryCallingCode: string;
}
interface CustomCountrySelectProps<T extends Country>
  extends Omit<AutocompleteProps<T, boolean, boolean, boolean>, 'renderInput'> {
  name: string;
  control?: Control<any>;
  label: string;
  defaultValue?: T | T[];
  handleChange?: (data: T | null) => void;

}

const CustomCountrySelect = <T extends Country>({
  name,
  control,
  label,
  defaultValue,
  fullWidth = true,
  options,
  handleChange,
  ...props
}: CustomCountrySelectProps<T>) => {
  // Deduplicate options by country name
  const uniqueOptions = Array.from(
    new Map(options.map((option: Country) => [option.name, option])).values()
  );
console.log(props)
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue || null}
      render={({ field, fieldState: { error } }) =>{

        return (
          <Autocomplete

            {...props}
            options={uniqueOptions as T[]}
            value={(countries.find((country) => country?.countryCallingCode === field.value?.countryCallingCode) || null) as T}
            onChange={(_, data:any) => {

              field.onChange(data);
              handleChange && handleChange(data as T | null);
            }}
            getOptionLabel={(option: any) => `${option.countryCallingCode} - ${option.name}`}

            filterOptions={(options, state) => {
              // Custom filtering logic
              const inputValue = state.inputValue.toLowerCase();
              return options.filter(
                (option) =>
                  option.name.toLowerCase().includes(inputValue) ||
                  option.countryCallingCode.includes(inputValue) // Match by countryCallingCode
              );
            }}
            renderOption={(props, option: any) => (
              <Box
                component="li"
                {...props}
                sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
              >
                <img
                  src={option.flags.png}
                  alt={`${option.name} flag`}
                  style={{ width: 20, height: 15, borderRadius: '2px' }}
                />
                <Typography>{option.name}</Typography>
              </Box>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label={label}
                error={!!error}
                helperText={error ? error.message : ''}
                fullWidth
              />
            )}
          />
        )
      }}
    />
  );
};

export default CustomCountrySelect;
