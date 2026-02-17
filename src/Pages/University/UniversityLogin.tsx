import React, { useState } from "react";
import { TextField } from "@mui/material";
import "./University.css";
import { TypographySet } from "../../Components/Typography";
import { useNavigate } from "react-router-dom";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { Field, Form, Formik } from "formik";

interface UniversityLoginProps {}

export const LoginUniversity: React.FC<UniversityLoginProps> = () => {
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  let navigate = useNavigate();

  const initialValues = {
    username: "",
    password: "",
  };

  const handleSubmit = (values: typeof initialValues) => {
    navigate("/university/delegates");
    // console.log("form submitted", values);
  };

  return (
    <>
      <div className="student-login">
        <div style={{ width: "100%", display: "flex" }}>
          <TypographySet redText="University" blackText="Log" />
        </div>
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          {({ values, handleChange }) => (
            <Form className="university-login">
              <div className="UserName">
                <Field
                  as={TextField}
                  required
                  id="outlined-basic"
                  label="User Name"
                  variant="outlined"
                  className="custom-input"
                  size="large"
                  name="username"
                  value={values.username}
                  onChange={handleChange}
                />
                <Field
                  as={TextField}
                  required
                  id="outlined-password-input"
                  label="Password"
                  type="password"
                  autoComplete="current-password"
                  className="custom-input"
                  size="large"
                  name="password"
                  value={values.password}
                  onChange={handleChange}
                />
              </div>
              <ButtonClick
                name="Login"
                variant="contained"
                className="login-btn"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};
