import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Box,
  FormHelperText,
  Autocomplete,
  TextField,
} from "@mui/material";
import { useState, useEffect } from "react";
import "./Dropdown.css";

interface GlobalDropdowns {
  label: string;
  value: string;
  onChange: any;
  options: any;
  required: any;
}

//@ts-ignore
function Dropdown(props) {
  const {
    dropdownname,
    id,
    labelId,
    values,
    options,
    width,
    className,
    onChange,
    backgroundColor,
    size,
    name,
    defaultValue,
    required,
    error,
    helperText,
    search,
  } = props;
  const [selectedOption, setSelectedOption] = useState(defaultValue || "");
  useEffect(() => {
    // Update selectedOption state when defaultValue changes
    setSelectedOption(defaultValue || "");
  }, [defaultValue]);

  const handleDropdownChange = (e: any, value: any) => {
    if (search === "yes" && value && value.label) {
      // console.log(e.target.value, "=", value.label)
      setSelectedOption(value.label);
      if (onChange) {
        onChange(value.label);
      }
    } else {
      setSelectedOption(e.target.value);
      if (onChange) {
        onChange(e.target.value);
      }
    }
  };

  const autocompleteOptions = options?.map((option: any) => ({
    label: option,
    value: values[options.indexOf(option)],
  }));

  return (
    <>
      <FormControl
        className={className}
        size={size}
        fullWidth
        sx={{ backgroundColor: { backgroundColor } }}
        error={error}
      >
        <InputLabel id={id} color="error">
          {dropdownname}
        </InputLabel>
        {search === "yes" ? (
          <Autocomplete
            className="autocomplete"
            disablePortal
            // @ts-ignore
            labelid={labelId}
            defaultValue={null}
            options={autocompleteOptions}
            value={selectedOption || null}
            onChange={(e, value: any) => handleDropdownChange(e, value)}
            color="error"
            name={name}
            isOptionEqualToValue={(option: any) =>
              option.label === option.value
            }
            sx={{
              width: { width },
              color: "#d5263f",
              "& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: "#d5263f",
              },
            }}
            componentsProps={{
              popper: {
                sx: {
                  '& .MuiAutocomplete-option': {
                    fontSize: '14px',
                  },
                },
              },
            }}
            required={required}
            error={error ? "true" : undefined}
            renderInput={(params) => (
              <TextField
                {...params}
                label={name}
                error={error}
                color="error"
              />
            )}
          />
        ) : (
          <Select
            // id="study"
            labelId={labelId}
            value={selectedOption}
            onChange={handleDropdownChange}
            color="error"
            name={name}
            defaultValue={defaultValue}
            sx={{ width: { width } }}
            required={required}
            error={error}
          >
            {/* @ts-ignore */}
            {options?.map((option, index) => (
              <MenuItem key={index} value={values[index]}>
                {option}
              </MenuItem>
            ))}
          </Select>
        )}

        {error && <FormHelperText error>{helperText}</FormHelperText>}
      </FormControl>
    </>
  );
}

export default Dropdown;

//@ts-ignore
export const GlobalDropdown: React.FC<GlobalDropdowns> = ({
  label,
  value,
  onChange,
  options,
  required,
}) => {
  const selectedValue = value !== undefined ? value : "";
  return (
    <Box>
      <FormControl fullWidth required={required}>
        <InputLabel
          id="global-dropdown-label"
          sx={{
            color: "#000",
            "&.Mui-focused": {
              color: "#d5263f",
            },
          }}
        >
          {label}
        </InputLabel>
        <Select
          labelId="global-dropdown-label"
          value={selectedValue}
          label={label}
          onChange={onChange}
        >
          {/* @ts-ignore */}
          {options?.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
