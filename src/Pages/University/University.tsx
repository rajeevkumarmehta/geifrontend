import { IconButton, InputAdornment, TextField } from "@mui/material";
import React, { useState } from "react";
import "./University.css";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import LockIcon from "@mui/icons-material/Lock";
import "./University.css";
import { useNavigate } from "react-router-dom";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { Field, Form, Formik, FormikHelpers } from "formik";
import { UniversityLoginSchema } from "../../Schemas/InputSchemas";
import SnackBar from "../../Components/SnackBar.tsx";
import { universityLogin } from "../../Services/UniversityServices.tsx";
interface UniversityLoginProps {}

const University: React.FC<UniversityLoginProps> = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  const initialValues = {
    username: "",
    password: "",
  };

  const handleShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (
    values: typeof initialValues,
    { resetForm }: FormikHelpers<typeof initialValues>
  ) => {
    setIsButtonLoading(true)
    try {
      let headers = {
        "Content-Type": "application/json",
      };
      const result = await universityLogin(values, headers);
      if (result?.compid && result?.token) {
        sessionStorage.setItem("universityid", result.compid);
        sessionStorage.setItem("token", result.token);
        sessionStorage.setItem("universityName", result.fname + ' ' + result.lname);
        navigate("/university/student-list");
      }
      else {
        setSnackbarSeverity("error");
        setSnackbarMessage(result);
        setSnackbarOpen(true);
      }
    } catch (error: any) {
      setSnackbarSeverity("error");
      setSnackbarMessage(error.response.data.error.message);
      setSnackbarOpen(true);
      // resetForm();
    }
    finally {
      setIsButtonLoading(false)
    }
  };

  const token = sessionStorage.getItem("token");
  const universityid = sessionStorage.getItem("universityid");
  const universityName = sessionStorage.getItem("universityName");
  if (token && universityid && universityName) {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("universityid");
    sessionStorage.removeItem("universityName");
  }

  return (
    <>
      <div className="university-container">
        <h2>
          <span>University</span> Login
        </h2>
        <Formik
          initialValues={initialValues}
          onSubmit={handleSubmit}
          validationSchema={UniversityLoginSchema}
        >
          {({ values, handleChange, handleBlur, touched, errors }) => (
            <Form className="university-form">
              <Field
                as={TextField}
                variant="outlined"
                label="Username"
                placeholder="example123"
                color="error"
                type="text"
                name="username"
                value={values.username}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.username && !!errors.username}
                helperText={touched.username && errors.username}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AccountCircleIcon />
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
                name="password"
                value={values.password}
                onChange={handleChange}
                onBlur={handleBlur}
                type={showPassword ? "text" : "password"}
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
                className="button"
                variant="contained"
                type="submit"
                name=" Login"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </Form>
          )}
        </Formik>
      </div>
      <SnackBar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={() => setSnackbarOpen(false)}
      />
    </>
  );
};

export default University;
