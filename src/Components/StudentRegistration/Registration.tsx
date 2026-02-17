import React, { useEffect, useState } from "react";
import "../../Pages/Student/CheckIn.css";
import {
  Box,
  Checkbox,
  FormControl,
  FormHelperText,
  Grid,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from "@mui/material";
import Dropdown from "../Dropdown/Dropdown";
import Button from "../Buttons/ButtonClick";
import { Snackbar } from "@mui/material";
import MuiAlert from "@mui/material/Alert";
import { useLocation, useNavigate } from "react-router-dom";
import { TypographySet } from "../Typography";
import { Field, Form, Formik, FormikHelpers } from "formik";
import { ProfileSchema } from "../../Schemas/InputSchemas";
import {
  eventStreamSpecialization,
  eventCountryList,
  studentRegistration,
  participateUniversitiesList,
  participateUniversityCountryList,
  referenceSchoolCollege,
} from "../../Services/StudentServices";
import { studentRegistrationThroughCountryDesk } from "../../Services/CountryDeskServices";
import { studentRegistrationThroughUniversity } from "../../Services/UniversityServices";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { AutofillHandler } from "../Input/InputField";

interface ProfileProps { }

const Registration: React.FC<ProfileProps> = () => {
  const [specialization, setSpecialization] = useState([]);
  const [country, setCountry] = useState<any>([]);
  // const [universityApply, setUniversityApply] = useState<boolean>();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [selectCountry, setSelectCountry] = useState<string[]>([]);
  const [howDidYouHear, setHowDidYouHear] = useState<string>();
  const [universityList, setUniversityList] = useState<string>();
  const [isSelectFocused, setIsSelectFocused] = useState<boolean>(false);
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const [uniAllList, setUniAllList] = useState<any>([])

  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));

  const initialValue = {
    firstName: "",
    lastName: "",
    email: "",
    mobileNumber: "",
    desiredLevelOfStudy: "",
    specialization: "",
    countryPreference: "",
    admissionYear: "",
    intake: "",
    howDidYouHear: "",
    universityList: "",
    universityName: "",
  };

  const navigate = useNavigate();
  let currentDate = new Date();
  const utcTime = currentDate.toISOString();

  let eventId = sessionStorage.getItem("eventId");
  let branchId: any = sessionStorage.getItem("branchId");
  let parsedId = parseInt(branchId);

  const location = useLocation();
  const { prevRoute } = location.state || {};
  // console.log(prevRoute);

  useEffect(() => {
    const fetchData = async () => {
      try {
        let response: any = await eventStreamSpecialization();
        setSpecialization(response);
        // let countryList: any = await participateUniversityCountryList(eventId);
        let countryList: any = await eventCountryList();
        setCountry(countryList);

        // const cityId = sessionStorage.getItem("cityId")
        // const refSchoolCollege = await referenceSchoolCollege(cityId)
        // const refEducation = refSchoolCollege.map((item: any) => item?.sc_name)
        // const updatedRefEducation = [...refEducation, 'Others']
        // setUniAllList(updatedRefEducation)


        const refSchoolCollege = await referenceSchoolCollege(eventId)
        const refSchool = refSchoolCollege.map((item: any) => item?.ref_school)
        const updatedRefSchool = [...refSchool, 'Others']
        setUniAllList(updatedRefSchool)

      } catch (error: any) {
        console.error("Error fetching event stream specialization:", error);
      }
    };
    fetchData();
  }, []);

  let handleSubmit: any;
  const token = sessionStorage.getItem("token");
  const headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };

  if (prevRoute === "/university/student-list") {
    const universityid: any = sessionStorage.getItem("universityid");

    handleSubmit = async (
      values: typeof initialValue,
      { resetForm }: FormikHelpers<typeof initialValue>
    ) => {
      // console.log(values);
      const uniqueId = (
        firstName: string,
        lastName: string,
        mobile: string
      ) => {
        const first = firstName.trim() + lastName;
        const mobileLast = mobile.slice(6, 10);
        const unique = first.slice(0, 4);
        const id = unique + mobileLast;
        const toLower = id.toLowerCase();
        return toLower;
      };
      const updatedValues = {
        ...values,
        event_venue_id: parsedId,
        registration_type: "Fast Track",
        fast_track_status: "pending",
        registrationdate: currentDate,
        gei_registered: true,
        arrivalcheckin: true,
        eventid: eventId,
        uniqueid: uniqueId(
          values.firstName,
          values.lastName,
          values.mobileNumber
        ),
      };
      const date = new Date();
      const objectKey = {
        first_name: updatedValues.firstName,
        last_name: updatedValues.lastName,
        email: updatedValues.email,
        mobile: updatedValues.mobileNumber,
        source: "Venue",
        admission_year: parseInt(updatedValues.admissionYear) || null,
        intake: updatedValues.intake,
        event_venue_id: updatedValues.event_venue_id,
        registration_type: "Fasttrack",
        fast_track_status: "completed",
        country_preference: updatedValues.countryPreference,
        level_of_study: updatedValues.desiredLevelOfStudy,
        registrationdate: currentDate,
        gei_registered: true,
        arrivalcheckin: true,
        arrivalcheckintime: date,
        inhousefair: true,
        eventid: eventId,
        uniqueid: updatedValues.uniqueid,
        specialization: updatedValues.specialization,
        area_of_study_id: 56,
        student_sub_source: updatedValues.howDidYouHear,
        ref_school:
          howDidYouHear === "My School/University told me"
            ? universityList !== "Others"
              ? updatedValues.universityList
              : updatedValues.universityName
            : "",
      };
      setIsButtonLoading(true)
      await studentRegistrationThroughUniversity(universityid, objectKey, headers)
        .then((res) => {
          navigate("/university/student-list");
          resetForm();
        })
        .catch((error: any) => {
          if (
            error.response.data.error.message ===
            "The request body is invalid. See error object `details` property for more info."
          ) {
            setSnackbarMessage("Please Fill the Fields Properly");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          } else if (
            error.response.data.error.message === "Data already exist"
          ) {
            setSnackbarMessage("Already an Account");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          }
        });
      setIsButtonLoading(true);
    };
  } else if (prevRoute === "/country-desk/student-list") {
    handleSubmit = async (
      values: typeof initialValue,
      { resetForm }: FormikHelpers<typeof initialValue>
    ) => {
      // console.log(values);
      const uniqueId = (
        firstName: string,
        lastName: string,
        mobile: string
      ) => {
        const first = firstName.trim() + lastName;
        const mobileLast = mobile.slice(6, 10);
        const unique = first.slice(0, 4);
        const id = unique + mobileLast;
        const toLower = id.toLowerCase();
        return toLower;
      };
      const updatedValues = {
        ...values,
        event_venue_id: parsedId,
        registration_type: "Fast Track",
        fast_track_status: "pending",
        registrationdate: currentDate,
        gei_registered: true,
        arrivalcheckin: true,
        eventid: eventId,
        uniqueid: uniqueId(
          values.firstName,
          values.lastName,
          values.mobileNumber
        ),
      };
      const date = new Date();
      const objectKey = {
        first_name: updatedValues.firstName,
        last_name: updatedValues.lastName,
        email: updatedValues.email,
        mobile: updatedValues.mobileNumber,
        source: "Venue",
        admission_year: parseInt(updatedValues.admissionYear) || null,
        intake: updatedValues.intake,
        event_venue_id: updatedValues.event_venue_id,
        registration_type: "Fasttrack",
        fast_track_status: "pending",
        country_preference: updatedValues.countryPreference,
        level_of_study: updatedValues.desiredLevelOfStudy,
        registrationdate: currentDate,
        countrydesk_checktime: utcTime,
        gei_registered: true,
        arrivalcheckin: true,
        arrivalcheckintime: date,
        inhousefair: true,
        eventid: eventId,
        uniqueid: updatedValues.uniqueid,
        specialization: updatedValues.specialization, //**************************************************** */
        // board_type: updatedValues.board || parseInt(updatedValues.scoreType),
        area_of_study_id: 56,
        student_sub_source: updatedValues.howDidYouHear,
        ref_school:
          howDidYouHear === "My School/University told me"
            ? universityList !== "Others"
              ? updatedValues.universityList
              : updatedValues.universityName
            : "",
      };
      // console.log(objectKey);
      setIsButtonLoading(true)
      await studentRegistrationThroughCountryDesk(objectKey, headers)
        .then((res) => {
          navigate("/country-desk/student-list");
          resetForm();
        })
        .catch((error: any) => {
          if (
            error.response.data.error.message ===
            "The request body is invalid. See error object `details` property for more info."
          ) {
            setSnackbarMessage("Please Fill the Fields Properly");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          } else if (
            error.response.data.error.message === "Data already exist"
          ) {
            setSnackbarMessage("Already an Account");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          }
        });
      setIsButtonLoading(true)
    };
  } else {
    handleSubmit = async (
      values: typeof initialValue,
      { resetForm }: FormikHelpers<typeof initialValue>
    ) => {
      // console.log(values);
      const uniqueId = (
        firstName: string,
        lastName: string,
        mobile: string
      ) => {
        const fullName = (firstName + lastName)
          .replace(/\s/g, "")
          .toLowerCase();
        const mobileLast = mobile.slice(6, 10);
        const unique = fullName.slice(0, 4);
        const id = unique + mobileLast;
        const toLower = id.toLowerCase();
        return toLower;
      };
      const updatedValues = {
        ...values,
        event_venue_id: parsedId,
        registration_type: "Fast Track",
        fast_track_status: "pending",
        registrationdate: currentDate,
        gei_registered: true,
        arrivalcheckin: true,
        eventid: eventId,
        uniqueid: uniqueId(
          values.firstName,
          values.lastName,
          values.mobileNumber
        ),
      };
      const date = new Date();
      const objectKey = {
        first_name: updatedValues.firstName,
        last_name: updatedValues.lastName,
        email: updatedValues.email,
        mobile: updatedValues.mobileNumber,
        source: "Venue",
        admission_year: parseInt(updatedValues.admissionYear) || null,
        intake: updatedValues.intake,
        event_venue_id: updatedValues.event_venue_id,
        registration_type: "Fasttrack",
        fast_track_status: "pending",
        // last_educational_level: updatedValues.lastAcademicQualification,
        // score_req_category: parseInt(updatedValues.scoreAchieved),
        country_preference: updatedValues.countryPreference,
        level_of_study: updatedValues.desiredLevelOfStudy,
        // applied_university: updatedValues.haveAppliedToUniversity,
        // score_range: parseInt(updatedValues.scoreAchieved),
        registrationdate: currentDate,
        gei_registered: true,
        arrivalcheckin: true,
        arrivalcheckintime: date,
        inhousefair: true,
        eventid: eventId,
        uniqueid: updatedValues.uniqueid,
        specialization: updatedValues.specialization, //**************************************************** */
        // board_type: updatedValues.board || parseInt(updatedValues.scoreType),
        area_of_study_id: 56,
        student_sub_source: updatedValues.howDidYouHear,
        ref_school:
          howDidYouHear === "My School/University told me"
            ? universityList !== "Others"
              ? updatedValues.universityList
              : updatedValues.universityName
            : "",
      };
      // console.log(objectKey);
      setIsButtonLoading(true)
      await studentRegistration(objectKey, headers)
        .then((res) => {
          if (prevRoute === "/university/student-list") {
            navigate("/university/student-list");
          } else if (prevRoute === "/country-desk/student-list") {
            navigate("/country-desk/student-list");
          } else {
            navigate("/student/continue-fast-track");
            sessionStorage.setItem("studentId", res.id);
            sessionStorage.setItem("user", res.first_name);
          }
          resetForm();
        })
        .catch((error: any) => {
          if (
            error.response.data.error.message ===
            "The request body is invalid. See error object `details` property for more info."
          ) {
            setSnackbarMessage("Please Fill the Fields Properly");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          } else if (
            error.response.data.error.message === "Data already exist"
          ) {
            setSnackbarMessage("Already an Account");
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
          }
        });
      setIsButtonLoading(false)
    };
  }

  const handleMultiple = (value: any) => {
    const selectedCountries =
      typeof value === "string" ? value.split(",") : value;
    const countryString = selectedCountries.join(", ");
    // console.log(countryString);
    setSelectCountry(countryString);
  };

  let year = currentDate.getFullYear();

  const yearAdmission = (year: number) => {
    let admissionyear: any = [];
    for (let i = 0; i < 5; i++) {
      var increaseyear = year + i;
      admissionyear.push(`${increaseyear}`);
    }
    return admissionyear;
  };

  let admYear = yearAdmission(year);

  return (
    <>
      <Box className="checkin-container">
        <div className="delegates-heading">
          <TypographySet redText="Student" blackText="Check-In" />
        </div>
        <Box className={`box-container ${isMediumScreen ? 'tab-registration' : ''}`}>
          <Box width="90%" mt={5} className="form-box">
            <Formik
              initialValues={initialValue}
              validationSchema={ProfileSchema}
              onSubmit={(values, formikHelpers) => {
                handleSubmit(values, formikHelpers);
              }}
            >
              {({ values, handleChange, handleBlur, errors, touched }) => (
                <Form>
                  <AutofillHandler/>
                  <Grid container spacing={2}>
                    {/* **************First Name************** */}
                    <Grid item xs={12} md={6}>
                      <Field
                        as={TextField}
                        label="Enter your First name"
                        type="text"
                        color="error"
                        size="large"
                        autoComplete="off"
                        fullWidth
                        name="firstName"
                        value={values.firstName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.firstName && !!errors.firstName}
                        helperText={touched.firstName && errors.firstName}
                      />
                    </Grid>
                    {/* ************** Last Name ************** */}
                    <Grid item xs={12} md={6}>
                      <Field
                        as={TextField}
                        label="Enter your Last name"
                        type="text"
                        color="error"
                        size="large"
                        fullWidth
                        autoComplete="off"
                        name="lastName"
                        value={values.lastName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.lastName && !!errors.lastName}
                        helperText={touched.lastName && errors.lastName}
                      />
                    </Grid>
                    {/* **************Email Field ***************/}
                    <Grid item xs={12} md={6}>
                      <Field
                        as={TextField}
                        label="Enter your Email"
                        type="email"
                        autoComplete="off"
                        name="email"
                        color="error"
                        size="large"
                        fullWidth
                        value={values?.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.email && !!errors.email}
                        helperText={touched.email && errors.email}
                      />
                    </Grid>
                    {/* ************** Mobile Number ***************/}
                    <Grid item xs={12} md={6}>
                      <Field
                        as={TextField}
                        label="Enter your Mobile number"
                        type="text"
                        color="error"
                        size="large"
                        fullWidth
                        name="mobileNumber"
                        value={values?.mobileNumber}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.mobileNumber && !!errors.mobileNumber}
                        helperText={touched.mobileNumber && errors.mobileNumber}
                        inputProps={{ maxLength: 10 }}
                      />
                    </Grid>
                    {/* ************** Desired Level Of Study************** */}
                    <Grid item xs={12} md={6}>
                      <Dropdown
                        dropdownname="Desired level of study"
                        id="study"
                        name="desiredLevelOfStudy"
                        labelId="study"
                        values={[
                          "Undergraduate",
                          "Postgraduate",
                          "Undergraduate Diploma",
                          "Postgraduate Diploma",
                          "Undergraduate Certificate",
                          "Graduate Certificate",
                          "Research",
                        ]}
                        options={[
                          "Under Graduate",
                          "Post Graduate",
                          "Under Graduate Diploma",
                          "Post Graduate Diploma",
                          "Under Graduate Certificate",
                          "Graduate Certificate",
                          "Research",
                        ]}
                        onChange={(value: any) => {
                          handleChange({
                            target: { name: "desiredLevelOfStudy", value },
                          });
                          // setDesiredStudyLevel(value);
                          // checking(value);
                        }}
                        error={
                          touched.desiredLevelOfStudy &&
                          !!errors.desiredLevelOfStudy
                        }
                        helperText={
                          touched.desiredLevelOfStudy &&
                          errors.desiredLevelOfStudy
                        }
                      />
                    </Grid>
                    {/* ************** Specialization************** */}
                    <Grid item xs={12} md={6}>
                      <Dropdown
                        dropdownname=""
                        // id="study"
                        labelId="specialization"
                        name="specialization"
                        handleBlur={handleBlur}
                        search="yes"
                        values={specialization?.map(
                          (option: any) => option?.title || ""
                        )}
                        options={specialization?.map(
                          (option: any) => option?.title || ""
                        )}
                        onChange={(value: any) =>
                          handleChange({
                            target: { name: "specialization", value },
                          })
                        }
                        error={
                          touched.specialization && !!errors.specialization
                        }
                        helperText={
                          touched.specialization && errors.specialization
                        }
                      />
                    </Grid>
                    {/* ************** Country Preference************** */}
                    <Grid item xs={12} md={6}>
                      <FormControl
                        fullWidth
                        error={
                          touched.countryPreference &&
                          !!errors.countryPreference
                        }

                      >
                        <InputLabel
                          id="demo-multiple-checkbox-label"
                          sx={{
                            backgroundColor: "white",
                            padding: "0 0.3rem",
                            color: isSelectFocused ? '#D5263F !important' : '',
                          }}
                        >
                          Country preference
                        </InputLabel>
                        <Select
                          labelId="demo-multiple-checkbox-label"
                          id="demo-multiple-checkbox"
                          multiple
                          name="countryPreference"
                          value={selectCountry}
                          onChange={(e) => {
                            const newValue: any = e.target.value;
                            handleMultiple(newValue);
                            setSelectCountry(newValue);
                            handleChange({
                              target: {
                                name: "countryPreference",
                                value: newValue.join(", "),
                              },
                            });
                          }}
                          input={<OutlinedInput
                            label="Tag"
                            onFocus={() => setIsSelectFocused(true)}
                            onBlur={() => setIsSelectFocused(false)}
                            sx={{
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor: isSelectFocused ? '#D5263F !important' : '',

                              }
                            }}
                          />}
                          renderValue={(selected) => selected.join(", ")}
                        >
                          {country?.map((item: any, index: any) => (
                            <MenuItem key={index} value={item?.country}>
                              <Checkbox
                                sx={{
                                  // color: "#D5263F",
                                  "&.Mui-checked": {
                                    color: "#D5263F",
                                  },
                                }}
                                checked={
                                  selectCountry.indexOf(item?.country) > -1
                                }
                              />
                              <ListItemText primary={item?.country} />
                            </MenuItem>
                          ))}
                        </Select>
                        {touched.countryPreference &&
                          errors.countryPreference && (
                            <FormHelperText error>
                              {errors.countryPreference}
                            </FormHelperText>
                          )}
                      </FormControl>
                    </Grid>
                    {/* **********Addmission Year Dropdown************** */}
                    <Grid item xs={12} md={6}>
                      <Dropdown
                        dropdownname="Admission year"
                        id="study"
                        labelId="admission"
                        name="admissionYear"
                        values={admYear}
                        options={admYear}
                        onChange={(value: any) =>
                          handleChange({
                            target: { name: "admissionYear", value },
                          })
                        }
                        error={touched.admissionYear && !!errors.admissionYear}
                        helperText={
                          touched.admissionYear && errors.admissionYear
                        }
                      />
                    </Grid>

                    {/* **********Intake Dropdown************** */}
                    <Grid item xs={12} md={6}>
                      <Dropdown
                        dropdownname="Intake"
                        id="study"
                        labelId="intake"
                        name="intake"
                        values={[
                          "Apr - Jul",
                          "Aug - Nov",
                          "Dec - March",
                        ]}
                        options={[
                          "Apr - Jul",
                          "Aug - Nov",
                          "Dec - March",
                        ]}
                        onChange={(value: any) =>
                          handleChange({
                            target: { name: "intake", value },
                          })
                        }
                        error={touched.intake && !!errors.intake}
                        helperText={
                          touched.intake && errors.intake
                        }
                      />
                    </Grid>


                    {/* **************How did you hear about Dropdown************** */}
                    <Grid item xs={12} md={6}>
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
                      <Grid item xs={12} md={6}>
                        <Dropdown
                          dropdownname=""
                          id="study"
                          labelId="Please select University/School"
                          name="Please select University/School"
                          handleBlur={handleBlur}
                          search="yes"
                          values={uniAllList}
                          options={uniAllList.map((option: string) => option.charAt(0).toUpperCase() + option.slice(1).toLowerCase())}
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
                      <Grid item xs={12} md={6}>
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
                  </Grid>
                  <Box mt={2} p={2} display="flex" justifyContent="flex-end">
                    <Button
                      type="submit"
                      variant="contained"
                      className="button update-btn"
                      name="Update / Submit"
                      hover="#D5263F"
                      loading={isButtonLoading}
                    />
                  </Box>
                </Form>
              )}
            </Formik>
          </Box>
        </Box>
      </Box>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MuiAlert
          elevation={6}
          variant="filled"
          onClose={() => setSnackbarOpen(false)}
          //@ts-ignore
          severity={snackbarSeverity}
        >
          {snackbarMessage}
        </MuiAlert>
      </Snackbar>
    </>
  );
};

export default Registration;
