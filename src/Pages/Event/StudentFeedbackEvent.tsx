import React, { useState } from "react";
import { Box, InputAdornment, TextField } from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import { Formik, Form, Field, FormikHelpers } from "formik";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import GlobalSnackbar from "../../Components/SnackBar";
import { useNavigate } from "react-router-dom";
import { CheckInSchema } from "../../Schemas/InputSchemas";
import "../Student/CheckIn.css";
import { studentSearch } from "../../Services/StudentFeedbackEvent";
import { OrTag } from "../../Components/Input/InputField";

interface StudentLoginProps {}

interface FormValues {
  email: string;
  mobile: string;
  uniqueId: string;
}

const StudentFeedbackEvent: React.FC<StudentLoginProps> = () => {
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  const initialValues: FormValues = {
    email: "",
    mobile: "",
    uniqueId: "",
  };

  const handleSubmit = async (
    { email, mobile, uniqueId }: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    const eventId = sessionStorage.getItem("eventId");

    if (!email && !mobile && !uniqueId) {
      setSnackbarMessage("Please Enter Registered Email/Mobile No/Unique Id");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      actions.setSubmitting(false);
      return;
    }

    let selectedField = email
      ? "Email ID"
      : mobile
      ? "Mobile Number"
      : "Unique ID";
    const filledValue = email || mobile || uniqueId;

    setIsButtonLoading(true)
    const result = await studentSearch(eventId, filledValue);

    if (!result || result.length === 0) {
      setSnackbarMessage(
        `Sorry, ${selectedField} not found, please register at the Registration Counter or contact the Help Desk.`
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } else if (result[0].arrivalcheckintime === null) {
      setSnackbarMessage(
        "Sorry, You have to Checkin First, then provide your valuable Feedback"
      );
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } else {
      sessionStorage.setItem("studentIds", result[0].id);
      navigate("/event/student-feedback");
    }
    setIsButtonLoading(false)
    actions.setSubmitting(false);
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <div>
      <div className="student-container">
        <h2>
          <span>Event</span> Feedback
        </h2>
        <Formik
          initialValues={initialValues}
          validationSchema={CheckInSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form className="student-register">
              <Box gap={1} className="field-container">
                <Field
                  as={TextField}
                  className="field"
                  variant="outlined"
                  label="Enter your Email"
                  placeholder="example@gmail.com"
                  color="error"
                  type="email"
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
                />
                <OrTag />
                <Field
                  as={TextField}
                  className="field"
                  variant="outlined"
                  label="Enter your mobile number"
                  placeholder="9876543210"
                  color="error"
                  type="text"
                  name="mobile"
                  value={values.mobile}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.mobile && !!errors.mobile}
                  helperText={touched.mobile && errors.mobile}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhoneIcon />
                      </InputAdornment>
                    ),
                    inputProps: {
                      maxLength: 10,
                    },
                  }}
                />
                <OrTag />
                <Field
                  as={TextField}
                  className="field"
                  maxLength={8}
                  variant="outlined"
                  label="Enter your Unique Id"
                  placeholder="e.g STUD1234"
                  color="error"
                  type="text"
                  name="uniqueId"
                  value={values.uniqueId}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched.uniqueId && !!errors.uniqueId}
                  helperText={touched.uniqueId && errors.uniqueId}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <BadgeIcon />
                      </InputAdornment>
                    ),
                    inputProps: {
                      maxLength: 8,
                    },
                  }}
                />
              </Box>
              <div className="button-container">
                <ButtonClick
                  className="button"
                  variant="contained"
                  type="submit"
                  name=" Submit"
                  hover="#D5263F"
                  loading={isButtonLoading}
                />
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

export default StudentFeedbackEvent;
