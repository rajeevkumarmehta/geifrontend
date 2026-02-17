import React, { useState } from "react";
import "./University.css";
import { Grid, TextField } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { TypographySet } from "../../Components/Typography";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import { Field, Form, Formik } from "formik";
import { EditDelegateSchema } from "../../Schemas/InputSchemas.ts";
import { putUniversityDelegate } from "../../Services/UniversityServices.tsx";

interface EditDelegateProps {}

const EditDelegate: React.FC<EditDelegateProps> = () => {
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  let navigate = useNavigate();
  let location = useLocation();
  let Editdata = location.state;
  let id = Editdata?.contactid;
  const compId = Number(sessionStorage.getItem("universityid"));

  const initialValue = {
    contactid: id,
    compid: compId,
    firstname: Editdata?.firstname,
    lastname: Editdata?.lastname,
    email: Editdata?.email,
    mobile: Editdata?.mobile,
    designation: Editdata?.designation,
    department: Editdata?.department,
  };

  const handle = async (values: typeof initialValue) => {
    let token = sessionStorage.getItem("token");
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
    setIsButtonLoading(true)
    await putUniversityDelegate(id, values, headers)
      .then((res) => {
        navigate("/university/delegates");
      })
      .catch((err) => {
        console.log(err);
      });
    setIsButtonLoading(false)
  };

  return (
    <>
      <main className="adddelegate">
        <div className="add-delegatehead">
          <TypographySet redText="Who's at " blackText="TC Global?" />
        </div>
        <Formik
          initialValues={initialValue}
          onSubmit={handle}
          validationSchema={EditDelegateSchema}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form>
              <div className="delegate-form">
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Firstname"
                      variant="outlined"
                      type="text"
                      fullWidth
                      color="error"
                      size="large"
                      name="firstname"
                      values={values.firstname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.firstname && !!errors.firstname}
                      helperText={touched.firstname && errors.firstname}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Lastname"
                      variant="outlined"
                      type="text"
                      fullWidth
                      color="error"
                      name="lastname"
                      values={values.lastname}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.lastname && !!errors.lastname}
                      helperText={touched.lastname && errors.lastname}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Email"
                      variant="outlined"
                      type="email"
                      fullWidth
                      color="error"
                      name="email"
                      values={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.email && !!errors.email}
                      helperText={touched.email && errors.email}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Mobile"
                      variant="outlined"
                      type="text"
                      fullWidth
                      color="error"
                      name="mobile"
                      values={values.mobile}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.mobile && !!errors.mobile}
                      helperText={touched.mobile && errors.mobile}
                      inputProps={{ maxLength: 10 }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Designation"
                      variant="outlined"
                      type="text"
                      fullWidth
                      color="error"
                      name="designation"
                      values={values.designation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.designation && !!errors.designation}
                      helperText={touched.designation && errors.designation}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Field
                      as={TextField}
                      label="Department"
                      variant="outlined"
                      type="text"
                      fullWidth
                      color="error"
                      name="department"
                      values={values.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.department && !!errors.department}
                      helperText={touched.department && errors.department}
                    />
                  </Grid>
                </Grid>
                <div className="add">
                  <ButtonClick
                    type="submit"
                    name="Update"
                    variant="contained"
                    className="button-delegate"
                    sx={{ backgroundColor: "#D5263F" }}
                    hover="#D5263F"
                    loading={isButtonLoading}
                  />
                </div>
              </div>
            </Form>
          )}
        </Formik>
      </main>
    </>
  );
};
export default EditDelegate;
