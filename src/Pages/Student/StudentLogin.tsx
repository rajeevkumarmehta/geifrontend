import React, { useEffect, useState } from "react";
import { Box, Grid, InputAdornment, TextField } from "@mui/material";
import { Formik, Form, Field, FormikHelpers } from "formik";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import GlobalSnackbar from "../../Components/SnackBar";
import { useNavigate } from "react-router-dom";
import { CheckInSchema } from "../../Schemas/InputSchemas";
import { patchRegistration, patchStudentId, referenceSchoolCollege, studentLogin } from "../../Services/StudentServices";
import PhoneIcon from "@mui/icons-material/Phone";
import { OrTag } from "../../Components/Input/InputField";
import EmailIcon from "@mui/icons-material/Email";
import BadgeIcon from "@mui/icons-material/Badge";
import "./CheckIn.css";
import Dropdown from "../../Components/Dropdown/Dropdown";

interface StudentLoginProps { }

interface FormValues {
  email: string;
  mobile: string;
  // uniqueId: string;
  howDidYouHear: string;
  universityList: string;
  universityName: string;
}

const StudentLogin: React.FC<StudentLoginProps> = () => {
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<string>("success");
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [howDidYouHear, setHowDidYouHear] = useState<string>();
  const [universityList, setUniversityList] = useState<string>();
  const [previousEducationVisible, setPreviousEducationVisible] = useState<boolean>(false)
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const [uniAllList, setUniAllList] = useState<any>([])
  const initialValues: FormValues = {
    email: "",
    mobile: "",
    // uniqueId: "",
    howDidYouHear: "",
    universityList: "",
    universityName: "",
  };

  // Function to handle student login
  const StudentLoggedIn = async (data: any, eventId: any, objectKey: any, UniChecker: any) => {
    if (data && eventId) {
      setIsButtonLoading(true)
      try {
        // Make API call to search for student
        const result = await studentLogin(eventId, data);

        // Handle different scenarios based on the search result
        if (result.length === 0) {
          // If student not found, navigate to student profile
          navigate("/student/profile");
          sessionStorage.setItem("registered", "false");
          sessionStorage.setItem("userIdentity", data);  
        } else if (
          result[0].fast_track_status === "" ||
          result[0].fast_track_status === "connect with RM" ||
          result[0].fast_track_status === "Meet RM at the Venue" ||
          result[0].fast_track_status === "pending" ||
          result[0].fast_track_status === "Self Fast Track" ||
          result[0].fast_track_status === null
        ) {
          // If student's fast track status is pending, navigate to continue fast track
          navigate("/student/continue-fast-track");
          sessionStorage.setItem("studentId", result[0].id);
          patchApiCall();
          sessionStorage.setItem("user", result[0].first_name);
        } else if (
          result[0]?.fast_track_status === "completed" ||
          result[0]?.fast_track_status === "Completed"
        ) {
          // If student's fast track status is completed, navigate to e-badge
          
          
          // for gei city based school college

          // const cityId = sessionStorage.getItem("cityId")
          // const response = await referenceSchoolCollege(cityId)
          // const refSchool = response.map((item: any) => item?.sc_name)
          // const updatedRefSchool = [...refSchool, 'Others']
          // setUniAllList(updatedRefSchool)


          // for gea for Outreach 

          const response = await referenceSchoolCollege(eventId)
          const refSchool = response.map((item: any) => item?.ref_school)
          const updatedRefSchool = [...refSchool, 'Others']
          setUniAllList(updatedRefSchool)
          
          if(response)
          {
            setPreviousEducationVisible(true)
          }

          // if (previousEducationVisible && (UniChecker.universityList || UniChecker.universityName)) {
          if (previousEducationVisible) {
          const res = await patchRegistration(result[0].id, objectKey)
            if (res.message) {
              setSnackbarMessage("University/School name is not filled");
              setSnackbarSeverity("error");
              setSnackbarOpen(true);
            }
            else {
              navigate("/student/ebadge", { state: { value: true } });
              sessionStorage.setItem("studentId", result[0].id);
              patchApiCall();
              sessionStorage.setItem("user", result[0].first_name);
            }
          }
        }
      } catch (error: any) {
        if (error.response && error.response.status === 401) {
          // If unauthorized access, show error message
          console.log("Unauthorized access");
          setSnackbarMessage(error.message);
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
        }
      }
      finally {
        setIsButtonLoading(false)
      }
    } else {
      // If required fields are missing, show error message
      console.error("Please Enter Registered Email/Mobile Number");
      setSnackbarMessage("Please Enter Registered Email/Mobile Number");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Remove session storage items if they exist
  const registered = sessionStorage.getItem("registered");
  const user = sessionStorage.getItem("user");
  const val = sessionStorage.getItem("val");
  const studentId = sessionStorage.getItem("studentId");
  const userIdentity = sessionStorage.getItem("userIdentity");
  if (registered || user || val || studentId || userIdentity) {
    sessionStorage.removeItem("registered");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("val");
    sessionStorage.removeItem("studentId");
    sessionStorage.removeItem("userIdentity");
  }

  // Function to make API call to patch student ID
  const patchApiCall = async () => {
    let studentId: any = sessionStorage.getItem("studentId");
    let stuId = parseInt(studentId);
    let date = new Date();
    const { id, values } = {
      id: stuId,
      values: { arrivalcheckin: true, arrivalcheckintime: date },
    };
    try {
      await patchStudentId(id, values);
    } catch (error: any) {
      setSnackbarMessage(error.message);
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    }
  };

  // Function to handle closing snackbar
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  // Function to handle form submission
  const handleSubmit = async (
    { email, mobile, howDidYouHear, universityList, universityName }: FormValues,
    actions: FormikHelpers<FormValues>
  ) => {
    // Check if at least one field is filled
    const filledValue = {
      studentSelectedField: email || mobile,
    };

    let UniChecker = {
      universityList: universityList,
      universityName: universityName
    }

    let objectKey = {
      student_sub_source: howDidYouHear,
      ref_school:
        howDidYouHear === "My School/University told me"
          ? universityList !== "Others"
            ? universityList
            : universityName
          : "",
    }

    const eventId = sessionStorage.getItem("eventId");
    StudentLoggedIn(filledValue?.studentSelectedField, eventId, objectKey, UniChecker);
    sessionStorage.setItem("val", "0");
    actions.setSubmitting(false);
  };

  return (
    <>
      <div className={`student-container`}>
        <h2>
          <span>Student</span> Check-In
        </h2>
        <Formik
          initialValues={initialValues}
          validationSchema={CheckInSchema(previousEducationVisible)}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleBlur, errors, touched }) => (
            <Form className="student-register">
              <Box gap={2} className="field-container">
                <Grid item xs={12} md={6}>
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
                </Grid>
                <OrTag />
                <Grid item xs={12} md={6}>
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
                </Grid>
                {/* <OrTag /> */}
                {/* <Grid item xs={12} md={6}>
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
                </Grid> */}
              </Box>

              {
                (previousEducationVisible) &&
                <Box sx={{ display: 'flex', gap: '0px', flexDirection: 'column' }}>
                  {/* **************How did you hear about Dropdown************** */}
                  <Grid item xs={12} md={6} mt={3}>
                    <Dropdown
                      dropdownname="How did you hear about the event?"
                      id="study"
                      labelId="hear"
                      name="howDidYouHear"
                      values={[
                        "Student Ambassador",
                        "TC Global RM/Staff",
                        "My School/University told me",
                        "Social Media Platform",
                        "From Word of Mouth/Friends/Family/Colleague",
                        "Others",
                      ]}
                      options={[
                        "Student Ambassador",
                        "TC Global RM/Staff",
                        "My School/University told me",
                        "Social Media Platform",
                        "From Word of Mouth/Friends/Family/Colleague",
                        "Others",
                      ]}
                      onChange={(value: any) => {
                        setHowDidYouHear(value);
                        handleChange({
                          target: { name: "howDidYouHear", value },
                        });
                        if (
                          howDidYouHear !== "My School/University told me"
                        ) {
                          setUniversityList("");
                        }
                      }}
                      error={touched.howDidYouHear && !!errors.howDidYouHear}
                      helperText={
                        touched.howDidYouHear && errors.howDidYouHear
                      }
                    />
                  </Grid>

                  {/* **************University List************** */}
                  {howDidYouHear === "My School/University told me" ? (
                    <Grid item xs={12} md={6} mt={3}>
                      <Dropdown
                        dropdownname=""
                        id="study"
                        labelId="Please select University/School"
                        name="Please select University/School"
                        handleBlur={handleBlur}
                        search="yes"
                        values={uniAllList}
                        options={uniAllList.map((option:string) => option.charAt(0).toUpperCase() + option.slice(1).toLowerCase())}
                        onChange={(value: any) => {
                          setUniversityList(value);
                          handleChange({
                            target: { name: "universityList", value },
                          });
                        }}
                        error={
                          touched.universityList && !!errors.universityList
                        }
                        helperText={
                          touched.universityList && errors.universityList
                        }
                      />
                    </Grid>
                  ) : null}


                  {/* ************** Enter your university/school name ***************/}
                  {howDidYouHear === "My School/University told me" &&
                    universityList === "Others" ? (
                    <Grid item xs={12} md={6} style={{ marginTop: '20px' }}>
                      <Field
                        as={TextField}
                        label="Enter your university/school name"
                        autoComplete="off"
                        type="text"
                        color="error"
                        size="large"
                        fullWidth
                        name="universityName"
                        value={values.universityName}
                        onChange={handleChange}
                        error={
                          touched.universityName && !!errors.universityName
                        }
                        helperText={
                          touched.universityName && errors.universityName
                        }
                      />
                    </Grid>
                  ) : null}
                </Box>
              }

              <div className="button-container">
                <ButtonClick
                  className="button"
                  variant="contained"
                  type="submit"
                  name="Submit"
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
    </>
  );
};

export default StudentLogin;
