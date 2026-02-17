import React, { useState } from "react";
import "./CountryDesk.css";
import {
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { Field, Form, Formik, FormikHelpers } from "formik";
import "./CountryDesk.css";
import { CountryDeskLoginSchema } from "../../Schemas/InputSchemas";
import { countryLoginApi } from "../../Services/CountryDeskServices";
import GlobalSnackbar from "../../Components/SnackBar";

interface CountryDeskLoginProps {}

const CountryDesk: React.FC<CountryDeskLoginProps> = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  const navigate = useNavigate();

  const initialValue = {
    email: "",
    password: "",
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  async function handleform(
    value: typeof initialValue,
    { resetForm }: FormikHelpers<typeof initialValue>
  ) {
    let data = { email: value.email, password: value.password };
    try {
      setIsButtonLoading(true)
      let result = await countryLoginApi(data);
      if (result.token) {
        sessionStorage.setItem("fname", result.fname);
        sessionStorage.setItem("token", result.token);
        sessionStorage.setItem("countryDeskId", result.empid);
        navigate("/country-desk/student-list");
      } else {
        setSnackbarMessage(result);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        resetForm();
      }
    } catch (error) {
      console.log(error);
    }
    finally{
      setIsButtonLoading(false)
    }
  }

  const token = sessionStorage.getItem("token");
  const fname = sessionStorage.getItem("fname");
  if (token && fname) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("fname");
  }

  return (
    <>
      <div className="countrydesk-container">
        <h2>
          <span>CountryDesk</span> Login
        </h2>
        <Formik
          initialValues={initialValue}
          onSubmit={handleform}
          validationSchema={CountryDeskLoginSchema}
        >
          {({ values, handleBlur, handleChange, errors, touched }) => (
            <Form className="countrydesk-form">
              <Field
                as={TextField}
                variant="outlined"
                label="Email/Username"
                color="error"
                type="text"
                placeholder="Email/Username"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && !!errors.email}
                helperText={touched.email && errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon />
                    </InputAdornment>
                  ),
                }}
              />{" "}
              <br />
              <Field
                as={TextField}
                variant="outlined"
                label="Password"
                placeholder="********"
                color="error"
                type={showPassword ? "text" : "password"}
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.password && !!errors.password}
                helperText={touched.password && errors.password}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={handleShowPassword}>
                        {showPassword ? (
                          <VisibilityIcon />
                        ) : (
                          <VisibilityOffIcon />
                        )}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <ButtonClick
                type="submit"
                className="button"
                variant="contained"
                name=" Login"
                hover="#D5263F"
                loading={isButtonLoading}
              />
              <div className="forgot-password">
                <Typography variant="subtitle2">
                  <span
                    onClick={() => navigate("/country-desk/forgot-password")}
                  >
                    Forgot Password?
                  </span>
                </Typography>
              </div>
            </Form>
          )}
        </Formik>
      </div>
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default CountryDesk;
