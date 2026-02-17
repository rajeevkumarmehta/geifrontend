import React, { useEffect, useState } from "react";
import { TypographySet } from "../../Components/Typography";
import { ErrorMessage, Field, Form, Formik, FormikHelpers } from "formik";
import { Grid, Box } from "@mui/material";
import { FastTrackStudentSchema } from "../../Schemas/InputSchemas";
import Dropdown from "../../Components/Dropdown/Dropdown";
import "./CheckIn.css";
import {
  getStudentData,
  lastBoardScore,
  lastAcademicQualification,
  scoreAchieved1,
  scoreAchieved,
  patchStudentId,
} from "../../Services/StudentServices";
import { TextField, Typography } from "@mui/material";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { useNavigate } from "react-router-dom";
import GlobalSnackbar from "../../Components/SnackBar";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const StudentFastTrack = () => {
  const eventId = sessionStorage.getItem("eventId");
  const studentId: any = sessionStorage.getItem("studentId");
  const [studentData, setStudentData] = useState<any>({});
  const [board, setBoard] = useState<any>();
  const [lastAcademic, setLastAcademic] = useState<any>();
  const [boardId, setBoardId] = useState();
  const [selectedScoreType, setSelectedScoreType] = useState<Number>();
  const [items, setItems] = useState([]);
  const [achieved, setAchieved] = useState([]);
  const [universityApply, setUniversityApply] = useState<boolean>();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  // const [isPercentage, setIsPercentage] = useState<boolean>(false);
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const navigate = useNavigate();
  const initialValue = {
    lastAcademicQualification: "",
    scoreType: "",
    board: 0,
    scoreAchieved: "",
    percentage: 0,
    haveAppliedToUniversity: "",
  };
  const [object, setObject] = useState({
    last_educational_level: initialValue?.lastAcademicQualification,
    score_req_category: initialValue.percentage || initialValue.scoreAchieved,
    score_range: initialValue.percentage || initialValue.scoreAchieved,
    board_type: initialValue?.board || parseInt(initialValue?.scoreType),
    applied_university: initialValue?.haveAppliedToUniversity,
  });

  useEffect(() => {
    try {
      const fetch = async () => {
        let response = await getStudentData(studentId, eventId);
        checking(response?.level_of_study);
        setStudentData(response);
      };
      fetch();
    } catch (err) {
      console.log(err);
    }
  }, [eventId, studentId]);
  const checking = (value: string) => {
    if (
      value === "Undergraduate" ||
      value === "Undergraduate Diploma" ||
      value === "Undergraduate Certificate"
    ) {
      const board = async () => {
        try {
          let result: any = await lastBoardScore();
          setBoard(result);
        } catch (error: any) {
          console.log("Error Comes through Board API", error);
        }
      };
      board();
    } else if (!value) {
      console.log("None");
    } else {
      const academic = async () => {
        try {
          let lastAcademics: any = await lastAcademicQualification();
          setLastAcademic(lastAcademics);
        } catch (error: any) {
          console.log("The error comes through Last Academic API", error);
        }
      };
      academic();
    }
  };
  const getLastAcademicQualification = (level: string) => {
    switch (level) {
      case "Undergraduate":
        return ["10th Grade", "11th Grade", "12th Grade"];
      case "Postgraduate":
        return ["Pursuing UG", "Graduate", "Pursuing PG"];
      case "Undergraduate Diploma":
        return ["10th Grade", "11th Grade", "12th Grade"];
      case "Postgraduate Diploma":
        return ["Pursuing UG", "Graduate", "Pursuing PG"];
      case "Undergraduate Certificate":
        return ["10th Grade", "11th Grade", "12th Grade"];
      case "Graduate Certificate":
        return ["Pursuing UG", "Graduate", "Pursuing PG"];
      case "Research":
        return ["Pursuing PG", "Post Graduate"];
      default:
        return [];
    }
  };
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  const handleSubmit = async (
    values: typeof initialValue,
    { resetForm }: FormikHelpers<typeof initialValue>
  ) => {

    // object = {
    //   last_educational_level: values?.lastAcademicQualification,
    //   score_req_category: initialValue.percentage || initialValue.scoreAchieved,
    //     //   isPercentage
    //     // ? parseInt(values?.percentage)
    //     // : parseInt(values?.scoreAchieved),
    //   score_range: initialValue.percentage || initialValue.scoreAchieved,
    //     //   isPercentage
    //     // ? parseInt(values?.percentage)
    //     // : parseInt(values?.scoreAchieved),
    //   board_type: values?.board || parseInt(values?.scoreType),
    //   applied_university: values?.haveAppliedToUniversity,
    // };

    setIsButtonLoading(true)
    try {
      const result = await patchStudentId(studentId, object)
      if (result.message) {
        setSnackbarMessage("Something went wrong. Please try again.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        // setTimeout(() => {
        //   window.location.reload()
        // }, 2000);
      }
      else {
        setSnackbarMessage("Details updated successfully.");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setTimeout(() => {
          navigate("/student/university-selection");
        }, 2000);
      }
      // console.log("result", result)
    }
    catch (error) {
      setSnackbarMessage("Something went wrong. Please try again.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      console.log(error)
    }
    finally{
      setIsButtonLoading(false)
    }
    // resetForm();
  };

  const head = async (num: number) => {
    if (num) {
      try {
        let check: any = await scoreAchieved1(num);
        setItems(check);
      } catch (error) {
        console.log(error);
      }
    }
  };
  const getScoreTypeOfUG = (val?: number) => {
    switch (val) {
      case 1:
        return ["Grade"];
      case 2:
        return ["Percentage"];
      case 3:
        return ["Points"];
      case 4:
        return ["IGCSE"];
      default:
        return [];
    }
  };
  const achivedScore = async (value: any) => {
    try {
      let scoring: any = await scoreAchieved(value);
      setAchieved(scoring);
      // console.log(scoring);
    } catch (error: any) {
      console.log("The error comes through Score Achieved API", error);
    }
  };

  return (
    <div
      className={`student-fast-track ${
        isSmallScreen ? "mobile-student-fast-track" : ""
      } `}
    >
      <div>
        <TypographySet redText="Fast" blackText="Track" />
      </div>
      <div>
        <Formik
          initialValues={initialValue}
          validationSchema={FastTrackStudentSchema}
          onSubmit={(values, formikHelpers) => {
            handleSubmit(values, formikHelpers);
          }}
        >
          {({ values, handleChange, errors, touched, setFieldValue }) => (
            <Form>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Dropdown
                    dropdownname="Last Academic Qualification"
                    id="study"
                    labelId="academic_qualification"
                    name="lastAcademicQualification"
                    values={getLastAcademicQualification(
                      studentData?.level_of_study
                    )}
                    options={getLastAcademicQualification(
                      studentData?.level_of_study
                    )}
                    onChange={(value: any) => {
                      handleChange({
                        target: {
                          name: "lastAcademicQualification",
                          value,
                        },
                      })
                      setObject({ ...object, last_educational_level: value })
                    }
                    }
                    error={
                      touched.lastAcademicQualification &&
                      !!errors.lastAcademicQualification
                    }
                    helperText={
                      touched.lastAcademicQualification &&
                      errors.lastAcademicQualification
                    }
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  {studentData.level_of_study === "Undergraduate" ||
                    studentData.level_of_study === "Undergraduate Diploma" ||
                    studentData.level_of_study === "Undergraduate Certificate" ? (
                    <Dropdown
                      dropdownname="Board"
                      id="study"
                      labelId="board"
                      name="board"
                      values={board?.map((item: any) => item?.id)}
                      options={board?.map((item: any) => item?.board)}
                      onChange={(value: any) => {
                        setBoardId(value);
                        head(value);
                        handleChange({
                          target: {
                            name: "board",
                            value,
                          },
                        });
                        // console.log("board type 1 =>", value)
                        setObject({ ...object, board_type: parseInt(value) })
                        setFieldValue("scoreType", "");
                        setFieldValue("percentage", "");
                        setFieldValue("scoreAchieved", "");
                      }}
                    />
                  ) : null}
                </Grid>
                {studentData?.level_of_study === "Postgraduate" ||
                  studentData?.level_of_study === "Postgraduate Diploma" ||
                  studentData?.level_of_study === "Graduate Certificate" ||
                  studentData?.level_of_study === "Research" ? (
                  <Grid item xs={12} md={6}>
                    <Dropdown
                      dropdownname="Score Type"
                      id="study"
                      labelId="score_type"
                      name="scoreType"
                      values={lastAcademic?.map((item: any) => item?.id)}
                      options={lastAcademic?.map((item: any) => item?.board)}
                      onChange={(value: any) => {
                        setSelectedScoreType(value);
                        achivedScore(value);
                        // console.log("score-type", value);

                        handleChange({
                          target: {
                            name: "scoreType",
                            value,
                          },
                        });
                        // console.log("board type 2 =>", value)
                        setObject({ ...object, board_type: parseInt(value) })
                        setFieldValue("percentage", "");
                        setFieldValue("scoreAchieved", "");
                      }}
                      error={touched.scoreType && !!errors.scoreType}
                      helperText={touched.scoreType && errors.scoreType}
                    />
                  </Grid>
                ) : (
                  <Grid item xs={12} md={6}>
                    <Dropdown
                      dropdownname="Score Type"
                      id="study"
                      labelId="score_type"
                      name="scoreType"
                      values={getScoreTypeOfUG(boardId)}
                      options={getScoreTypeOfUG(boardId)}
                      onChange={(value: any) => {
                        // console.log("score-type", value)
                        handleChange({
                          target: {
                            name: "scoreType",
                            value,
                          },
                        });
                        // console.log("board type text =>", value)
                        // This is for only showing option for UI not updating
                        setFieldValue("percentage", "");
                        setFieldValue("scoreAchieved", "");
                      }}
                      error={touched.scoreType && !!errors.scoreType}
                      helperText={touched.scoreType && errors.scoreType}
                    />
                  </Grid>
                )}
                {selectedScoreType && (
                  <Grid item xs={12} md={6}>
                    {selectedScoreType === 5 ? (
                      <Field
                        as={TextField}
                        // id="study"
                        label="Enter your Percentage"
                        maxLength={5}
                        autoComplete="off"
                        type="text"
                        color="error"
                        size="large"
                        fullWidth
                        name="percentage"
                        value={values.percentage}
                        // onChange={handleChange}
                        onChange={(e: any) => {
                          const inputVal = e.target.value;
                          // Only allow digits and ensure the value is between 0 and 100
                          if (/^\d{0,2}(\.\d{0,2})?$/.test(inputVal)) {
                            handleChange(e);
                          }
                          // console.log("percentage", inputVal);
                          // setIsPercentage(true);
                          setObject({ ...object, score_range: parseInt(inputVal), score_req_category: parseInt(inputVal) })
                        }}
                        error={touched.percentage && !!errors.percentage}
                        helperText={touched.percentage && errors.percentage}
                      />
                    ) : (
                      <Dropdown
                        dropdownname="Score Achieved"
                        id="study"
                        labelId="score_achieved"
                        name="scoreAchieved"
                        values={achieved?.map((item: any) => item?.id)}
                        options={achieved?.map((item: any) => item?.score)}
                        onChange={(value: any) => {
                          handleChange({
                            target: { name: "scoreAchieved", value },
                          });
                          // object.score_range = parseInt(value)
                          // object.score_req_category = parseInt(value)
                          setObject({
                            ...object,
                            score_range: parseInt(value),
                            score_req_category: parseInt(value)
                          })
                        }}
                        // console.log("score achived value", value)
                        error={touched.scoreAchieved && !!errors.scoreAchieved}
                        helperText={
                          touched.scoreAchieved && errors.scoreAchieved
                        }
                      />
                    )}
                  </Grid>
                )}
                <Grid item xs={12} md={6}>
                  {boardId ? (
                    boardId === 1 || boardId === 3 ? (
                      <Dropdown
                        dropdownname="Score Achieved"
                        id="study"
                        labelId="grade"
                        name="scoreAchieved"
                        values={items?.map((item: any) => item.id)}
                        options={items?.map((item: any) => item.score)}
                        onChange={(value: any) => {
                          handleChange({
                            target: { name: "scoreAchieved", value },
                          });
                          setObject({
                            ...object,
                            score_range: parseInt(value),
                            score_req_category: parseInt(value)
                          })
                          // console.log("score achived value", value)
                        }}
                        error={touched.scoreAchieved && !!errors.scoreAchieved}
                        helperText={
                          touched.scoreAchieved && errors.scoreAchieved
                        }
                      />
                    ) : (
                      <Field
                        as={TextField}
                        label="Enter your Percentage"
                        maxLength={5}
                        autoComplete="off"
                        type="text"
                        color="error"
                        size="large"
                        fullWidth
                        name="percentage"
                        value={values.percentage}
                        // onChange={handleChange}
                        onChange={(e: any) => {
                          const inputVal = e.target.value;
                          // Only allow digits and ensure the value is between 0 and 100
                          if (/^\d{0,2}(\.\d{0,2})?$/.test(inputVal)) {
                            handleChange(e);
                          }
                          // setIsPercentage(true);
                          setObject({ ...object, score_range: parseInt(inputVal), score_req_category: parseInt(inputVal) })
                          // console.log("percentage", inputVal);
                        }}
                        error={touched.percentage && !!errors.percentage}
                        helperText={touched.percentage && errors.percentage}
                      />
                    )
                  ) : null}
                </Grid>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box className="applied-box" mt={3}>
                  <Typography variant="body1" color="black">
                    Have you already applied to any University?
                  </Typography>
                  <Box mt={1}>
                    <ButtonClick
                      sx={{
                        borderColor: "#D5263F",
                        width: "50px",
                        height: "40px",
                        marginRight: "10px",
                        color: universityApply === true ? "#fff" : "#d5263f",
                        backgroundColor:
                          universityApply === true ? "#d5263f" : "",
                        "&:hover": {
                          borderColor: "#D5263F",
                          backgroundColor: "",
                        },
                      }}
                      variant="outlined"
                      className="yes"
                      name="Yes"
                      onClick={() => {
                        handleChange({
                          target: {
                            name: "haveAppliedToUniversity",
                            value: "Yes",
                          },
                        });
                        setObject({ ...object, applied_university: "Yes" })
                        setUniversityApply(true);
                      }}
                    />

                    <ButtonClick
                      sx={{
                        borderColor: "#D5263F",
                        width: "50px",
                        height: "40px",
                        color: universityApply === false ? "#fff" : "#d5263f",
                        backgroundColor:
                          universityApply === false ? "#d5263f" : "",
                        "&:hover": {
                          borderColor: "#D5263F",
                          backgroundColor: "",
                        },
                      }}
                      variant="outlined"
                      className="no"
                      name="No"
                      onClick={() => {
                        handleChange({
                          target: {
                            name: "haveAppliedToUniversity",
                            value: "No",
                          },
                        });
                        setObject({ ...object, applied_university: "No" })
                        setUniversityApply(false);
                      }}
                    />
                  </Box>
                </Box>
              </Grid>

              <ErrorMessage
                name="haveAppliedToUniversity"
                component="div"
                className="haveAppliedToUniversity"
              />

              <Box mt={8} p={2} pr={0} display="flex" justifyContent="flex-end">
                <ButtonClick
                  type="submit"
                  variant="contained"
                  className="button"
                  name="Next"
                  hover="#D5263F"
                  sx={{ backgroundColor: "#D5263F", width: '100px', height: '40px' }}
                  loading={isButtonLoading}
                />
              </Box>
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
export default StudentFastTrack;
