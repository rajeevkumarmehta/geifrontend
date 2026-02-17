import React, { useState } from "react";
import { InputAdornment, TextField, Typography } from "@mui/material";
import "../Common.css";
import ButtonClick from "../Buttons/ButtonClick";
import GlobalSnackbar from "../SnackBar";
import { Form, Formik, FormikHelpers } from "formik";
import { ForgotSchema } from "../../Schemas/InputSchemas";
import EmailIcon from "@mui/icons-material/Email";
import { forgotPassword } from "../../Services/CountryDeskServices";
import { useNavigate } from "react-router-dom";

interface FormValues {
  email: string;
}

const ForgotPasswordCountryDesk = () => {
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
   const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const initialValues: FormValues = {
    email: "",
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  let navigate = useNavigate();

  const handleForgot = async (
    values: typeof initialValues,
    { resetForm }: FormikHelpers<typeof initialValues>
  ) => {
    setIsButtonLoading(true)
    try {
      let result = await forgotPassword(values?.email);
      if (result.status === true) {
        setSnackbarMessage(result.message);
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setTimeout(() => {
          navigate("/country-desk/login");
        }, 2000);
      } else {
        setSnackbarMessage(result.message);
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
      }
      resetForm();
    } catch (error: any) {
      setSnackbarMessage(error.message);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
    finally {
      setIsButtonLoading(false)
    }
  };

  return (
    <div className="forgot-container">
      <h2>
        <span>Forgot</span> Password
      </h2>
      <div>
        <Formik
          initialValues={initialValues}
          validationSchema={ForgotSchema}
          onSubmit={(values, formikHelpers) => {
            handleForgot(values, formikHelpers);
          }}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form className="student-register">
              <TextField
                variant="outlined"
                label="Email"
                placeholder="example@gmail.com"
                color="error"
                name="email"
                fullWidth
                value={values?.email}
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
              />
              <ButtonClick
                type="submit"
                className="button"
                variant="contained"
                name="Submit"
                hover="#D5263F"
                loading={isButtonLoading}
              />
              <div className="forgot-password">
                <Typography variant="subtitle2">
                  <span onClick={() => navigate("/country-desk/login")}>
                    Back to Login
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
    </div>
  );
};

export default ForgotPasswordCountryDesk;
