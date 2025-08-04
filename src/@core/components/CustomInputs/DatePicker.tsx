import { LocalizationProvider, DatePicker } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';
import React from 'react';

interface CustomDatePickerProps {
  label: string;
  onClear?: () => void;
  onChange?: (value: any | null) => void; // Emit Dayjs | null, let parent handle conversion
  minDate?: Dayjs;
  maxDate?: Dayjs;
  fullWidth?: boolean;
}

const CustomDatePickerWithNoControll: React.FC<CustomDatePickerProps> = ({
  label,
  onClear,
  onChange,
  minDate,
  maxDate,
  fullWidth = true,
}) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        className={fullWidth ? 'w-full' : ''}
        onChange={(newValue) => {
          if (newValue && dayjs(newValue).isValid()) {
            onChange?.(dayjs(newValue)); // Emit valid Dayjs instance
          } else {
            onChange?.(null); // Emit null for invalid or cleared value
          }
        }}
        minDate={minDate}
        maxDate={maxDate}
        slotProps={{
          field: { clearable: true, onClear },
        }}
      />
    </LocalizationProvider>
  );
};

export default CustomDatePickerWithNoControll;
