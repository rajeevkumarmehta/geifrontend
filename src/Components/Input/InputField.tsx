import React, { useEffect } from "react";
import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import { useFormikContext } from 'formik';

interface CustomInputProps {
  required?: boolean;
  id?: string;
  label?: string;
  value?: string;
  placeholder?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  size?: "small" | "medium";
  variant?: "standard" | "outlined" | "filled";
  type?: string;
  fullWidth?: boolean;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  searchButton?: boolean;
  onClick?: () => void;
}

const InputField: React.FC<CustomInputProps> = ({
  label,
  variant,
  size,
  onChange,
  value,
}) => {
  return (
    <TextField
      fullWidth
      label={label}
      variant={variant}
      size={size}
      onChange={onChange}
      value={value}
    />
  );
};

export default InputField;

export const CustomUserInput: React.FC<CustomInputProps> = ({
  required,
  id,
  label,
  value,
  onChange,
  size,
  placeholder,
  variant,
  type,
  fullWidth,
  onKeyDown,
  searchButton,
  onClick
}) => {
  return (
    <>
      {
        (searchButton) ?
          <TextField
            required={required}
            id={id}
            label={label}
            variant={variant}
            className="custom-input"
            placeholder={placeholder}
            size={size}
            value={value}
            onChange={onChange}
            type={type}
            fullWidth={fullWidth}
            onKeyDown={onKeyDown}
            InputProps={{
              endAdornment: (
                <InputAdornment position='end'>
                  <SearchIcon
                    className="search-icon"
                    name="Search"
                    sx={{ color: '#d5263f' }}
                    onClick={onClick}
                  />
                </InputAdornment>
              )
            }}
          />
          :
          <TextField
            required={required}
            id={id}
            label={label}
            variant={variant}
            className="custom-input"
            placeholder={placeholder}
            size={size}
            value={value}
            onChange={onChange}
            type={type}
            fullWidth={fullWidth}
            onKeyDown={onKeyDown}
          />
      }
    </>
  );
};

export const CustomPasswordInput: React.FC<CustomInputProps> = ({
  required,
  id,
  label,
  value,
  onChange,
  variant,
}) => {
  return (
    <TextField
      required={required}
      id={id}
      label={label}
      type="password"
      autoComplete="current-password"
      className="custom-input"
      size="medium" // Defaulting to medium size for password input
      variant={variant}
      value={value}
      onChange={onChange}
    />
  );
};

export const OrTag: React.FC = () => {
  return (
    <div className="or-tag">
      <hr className="hr" />
      <span className="or-text">OR</span>
      <hr className="hr" />
    </div>
  );
};

export const AutofillHandler = () => {
  const { setFieldValue } = useFormikContext<any>();

  useEffect(() => {
    const isEmail = (input: string) => {
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return emailRegex.test(input)
    }

    const isMobile = (input: string) => {
      const mobileRegex = /^\d+$/;
      return mobileRegex.test(input)
    }

    const identifyInput = (input: string) => {
      if (isEmail(input)) {
        setFieldValue('email', input);
      }
      if (isMobile(input)) {
        setFieldValue('mobileNumber', input);
      }
    }

    let userIdentity = sessionStorage.getItem("userIdentity");
    if (userIdentity) {
      identifyInput(userIdentity)
    }
  }, [setFieldValue]);

  return null; // It doesn't render anything
};
