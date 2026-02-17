import { InputAdornment, TextField } from "@mui/material";
import SearchIcon from '@mui/icons-material/Search';
import "./Common.css";

interface CustomUserInputProps {
  required?: boolean;
  id?: string;
  label?: string;
  value?: string;
  placeholder?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  size?: "small" | "medium" | "normal";
  variant?: "standard" | "outlined" | "filled";
  type?: string;
  fullWidth?: boolean;
  onKeyDown?: (event: React.KeyboardEvent<HTMLInputElement>) => void;
  searchButton?: boolean;
  onClick?: () => void;
}

const CustomUserInput: React.FC<CustomUserInputProps> = ({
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
            // @ts-ignore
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
            // @ts-ignore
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

export default CustomUserInput;
//@ts-ignore
export const CustomPasswordInput = ({
  //@ts-ignore
  required,
  //@ts-ignore
  id,
  //@ts-ignore
  label,
  //@ts-ignore
  value,
  //@ts-ignore
  onChange,
  //@ts-ignore
  variant,
}) => {
  return (
    <>
      <TextField
        required={required}
        id={id}
        label={label}
        type="password"
        autoComplete="current-password"
        className="custom-input"
        //@ts-ignore
        size="large"
        variant={variant}
        value={value}
        onChange={onChange}
      />
    </>
  );
};

export const OrTag = () => {
  return (
    <>
      <div
        className="or-tag"
      >
        <hr className="hr" />
        <span
          className="or-text"
        >
          OR
        </span>
        <hr className="hr" />
      </div>
    </>
  );
};
