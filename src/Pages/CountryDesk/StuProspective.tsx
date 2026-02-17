import React, { useEffect, useState } from "react";
import "./CountryDesk.css";
import {
  Box,
  FormControl,
  FormControlLabel,
  Grid,
  Radio,
  RadioGroup,
  Typography,
} from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { radiodata, stuProsHeader } from "../../Config/StuProsTable";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { useLocation, useNavigate } from "react-router-dom";
import SchoolIcon from "@mui/icons-material/School";
import { TypographySet } from "../../Components/Typography";
import {
  getUniversityStudentInteraction,
  patchUniversityStudentInteraction,
  postUniversityStudentInteraction,
} from "../../Services/CountryDeskServices";
import { getStudentData } from "../../Services/StudentServices";
import { useMemo } from "react";
import Checkbox from "@mui/material/Checkbox";
import GlobalSnackbar from "../../Components/SnackBar";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const StuProspective = () => {
  const [studentData, setStudentData] = useState<any>({});
  const [postedData, setPostedData] = useState<any>();
  const [remark, setRemark] = useState("");
  const [radioData, setRadioData] = useState<string>("");
  const [selectedCheckboxes, setSelectedCheckboxes] = useState<string>("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)


  const location = useLocation();
  const navigate = useNavigate();
  const handleChange = (event: any) => {
    const checkboxName = event.target.name;
    const isChecked = event.target.checked;
    // console.log(checkboxName, isChecked);

    setSelectedCheckboxes((prevSelected) => {
      if (isChecked) {
        // Add the checkbox label to the selected checkboxes string
        return prevSelected ? `${prevSelected},${checkboxName}` : checkboxName;
      } else {
        // Remove the checkbox label from the selected checkboxes string
        return prevSelected
          ? prevSelected
            .split(",")
            .filter((item) => item.trim() !== checkboxName)
            .join(",")
          : "";
      }
    });
  };

  const stuProsRow = useMemo(
    () => [
      {
        name: "Level of Study",
        data: studentData ? studentData?.level_of_study : "Not Selected Yet",
      },
      {
        name: "Admission Year",
        data: studentData ? studentData?.admission_year : "Not Selected Yet",
      },
      {
        name: "Specialization",
        data: studentData ? studentData?.specialization : "Not Selected Yet",
      },
      {
        name: "Board",
        data: studentData ? studentData?.lastBoardScoring?.board : "CBSE",
      },
      {
        name: "Score Type",
        data: studentData?.board_type
          ? studentData?.board_type === 1
            ? "Grade"
            : studentData?.board_type === 2
              ? "Percentage"
              : studentData?.board_type === 3
                ? "Points"
                : studentData?.lastBoardScoring?.board
          : null,
      },
      {
        name: "Score Achieved/Expected",
        data: studentData
          ? studentData?.lastBoardScoring?.id === 2 ||
            studentData?.lastBoardScoring?.id === 5
            ? studentData?.score_req_category
            : studentData?.scoreRange?.score
          : null,
      },
    ],
    [studentData]
  );

  const checkboxData = useMemo(
    () => [
      { label: "CMAP+", name: "CMAP" },
      { label: "SAT", name: "SAT" },
      { label: "GMAT", name: "GMAT" },
      { label: "GRE", name: "GRE" },
      { label: "IELTS", name: "IELTS" },
      { label: "PTE", name: "PTE" },
      { label: "TOEFL", name: "TOEFL" },
      { label: "NCUK", name: "NCUK" },
    ],
    []
  );

  let selectedDesk: any;
  // console.log("selected desk",location.state.data)
  selectedDesk = location.state.data.selectcountrydesk;

  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem("token");
      const eventId = sessionStorage.getItem("eventId");
      try {
        let fetchedData = await getUniversityStudentInteraction(
          // location.state.data.universityid[0],
          location.state.data.studentid,
          token
        );
        setPostedData(fetchedData);

        if (selectedDesk.length === 1) {
          const filterFetchedData = selectedDesk?.flatMap((desk: any) =>
            fetchedData?.filter((studentData: any) => studentData?.compid === desk.compid)
          );
          setSelectedCheckboxes(filterFetchedData[0]?.learning_interest);
          setRadioData(
            filterFetchedData[0]?.country_enroll || filterFetchedData[0]?.learning_enroll
          );
          setRemark(filterFetchedData[0]?.country_desk || filterFetchedData[0]?.comments);
        }

        setStudentData(
          await getStudentData(location.state.data.studentid, eventId)
        );
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [location.state]);

  const interactionIdData = postedData?.
    filter((studentData: any) => selectedDesk?.some((desk: any) => desk.compid === studentData?.compid))
    .map((item: any) => item.interaction_id);

  const isDeskNotApplied = selectedDesk?.some((desk: any) =>
    !postedData?.some((studentData: any) => studentData?.compid === desk.compid)
  );

  const isDeskApplied = selectedDesk?.some((desk: any) =>
    postedData?.some((studentData: any) => studentData?.compid === desk.compid)
  );

  // console.log('Not Applied', isDeskNotApplied)
  // console.log('isDesk Applied', isDeskApplied)
  // console.log("posted data =>",postedData)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (location.state.data.desk[0] === 343963) {
        // Validate checkbox selection
        if (!selectedCheckboxes) {
          setSnackbarMessage(
            "Please select at least one checkbox for Interested In."
          );
          setSnackbarSeverity("error");
          setSnackbarOpen(true);
          return;
        }
      }

      // Validate radio selection and remarks
      if (!radioData) {
        setSnackbarMessage("Please select Enroll Type.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        return;
      }

      if (!remark) {
        setSnackbarMessage("Please enter your Remarks.");
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        return;
      }
      const token = sessionStorage.getItem("token");
      const id: any = sessionStorage.getItem("countryDeskId");
      const date = new Date();
      let selectedCheckbox = selectedCheckboxes;
      const values = {
        student_id: studentData?.id,
        // compid: location.state.data.universityid,
        interaction_id: interactionIdData,
        country_desk: remark,
        tstp: date,
        country_enroll: radioData,
        enter_by: parseInt(id),
        learning_enroll: radioData,
        learning_interest: selectedCheckbox,
        comments: remark,
      };

      const postValue = {
        ...values,
        compid: location.state.data.universityid,
      }
      delete postValue.interaction_id;

      if (location.state.data.desk[0] === 343963) {
        if (isDeskNotApplied) {
          setIsButtonLoading(true)
          await postUniversityStudentInteraction(postValue, token);
          setIsButtonLoading(false)
          navigate("/country-desk/student-list");
        } else {
          setIsButtonLoading(true)
          await patchUniversityStudentInteraction(
            // postedData.interaction_id,
            values,
            token
          );
          setIsButtonLoading(false)
          navigate("/country-desk/student-list");
        }
      } else {
        const value = {
          student_id: studentData?.id,
          // compid: location.state.data.universityid,
          interaction_id: interactionIdData,
          country_desk: remark,
          tstp: date,
          country_enroll: radioData,
          enter_by: parseInt(id),
        };
        const postValue = {
          ...value,
          compid: location.state.data.universityid,
        }
        delete postValue.interaction_id;
        // console.log("posted data without Learning Desk", postedData)
        setIsButtonLoading(true)
        if (isDeskNotApplied) {
          await postUniversityStudentInteraction(postValue, token);
        }

        if (isDeskApplied) {
          await patchUniversityStudentInteraction(
            // postedData.interaction_id,
            value,
            token
          );
        }
        
        setIsButtonLoading(false)
        navigate("/country-desk/student-list");
      }
    } catch (error) {
      console.error("Error occurred while handling submit:", error);
    }
  };
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <Box className={`stud-interaction-container
              ${isSmallScreen ? 'mobile-student-interaction' : ''}
      `}>
        <div className="delegates-heading">
          <TypographySet redText="Student" blackText="Interaction" />
        </div>
        <Box className="name-container">
          <SchoolIcon className="icon" />
          <Typography ml={4} sx={{ fontSize: '1rem', fontWeight: 600, color: "#D5263F", fontFamily: '"Montserrat", sans-serif' }}>
            {studentData ? (
              <span className="student-name">
                {studentData.first_name} {studentData.last_name} -{" "}
                <span style={{ color: "black" }}>{selectedDesk.map((desk: any) => desk.university).join(', ')}</span>
              </span>
            ) : (
              "Student Name"
            )}
          </Typography>
        </Box>
        <form onSubmit={handleSubmit}>
          <Box mt={2}>
            <TableContainer component={Paper} elevation={6}>
              <Table className="table-container" aria-label="simple table">
                <TableHead>
                  <TableRow>
                    {stuProsHeader?.map((item, index) => {
                      return (
                        <TableCell
                          key={index}
                          //@ts-ignore
                          align={item.align}
                          className="head-cell"
                          colSpan={2}
                        >
                          <b>{item.label}</b>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody className="table-body">
                  {stuProsRow?.map((row) => (
                    <TableRow key={row.name}>
                      <TableCell component="th" scope="row">
                        {row.name}
                      </TableCell>
                      <TableCell>{row.data}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
          {location.state.data.desk[0] === 343963 ? (
            <div>
              <Typography variant="h6" mt={5} mb={1}>
                Interested in
              </Typography>
              <Box component={Paper} className="exam-container">
                <Grid container spacing={2}>
                  {checkboxData.map((checkbox, index) => (
                    <Grid key={index} lg={3} md={4} sm={6} xs={6} item>
                      <FormControlLabel
                        control={
                          <Checkbox
                            sx={{
                              // color: "#D5263F",
                              "&.Mui-checked": {
                                color: "#D5263F",
                              },
                            }}
                            checked={selectedCheckboxes?.includes(
                              checkbox.name
                            )}
                            onChange={handleChange}
                            name={checkbox.name}
                          />
                        }
                        label={checkbox.label}
                      />
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </div>
          ) : null}

          <Box className="details-grid" mt={5} mb={5}>
            <TableContainer component={Paper}>
              <Table>
                <TableBody className="grid-table-body">
                  <TableRow>
                    <TableCell colSpan={2}>
                      <RadioGroup row className="radio-group-outer">
                        <FormControl component="fieldset">
                          <RadioGroup
                            row
                            className="radio-group-inner"
                            value={radioData}
                            onChange={(e: any) => setRadioData(e.target.value)}
                          >
                            {radiodata?.map((item) => (
                              <FormControlLabel
                                key={item.value}
                                value={item.value}
                                control={
                                  <Radio
                                    className="radio"
                                    color="primary"
                                    size="medium"
                                  />
                                }
                                label={item.value}
                                labelPlacement="end"
                                style={{ marginLeft: "5px" }}
                              />
                            ))}
                          </RadioGroup>
                        </FormControl>
                      </RadioGroup>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          <textarea
            //  @ts-ignore
            rows="4"
            placeholder="Remarks"
            style={{ width: "100%", padding: "5px" }}
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
          />

          <Box display="flex" justifyContent="end" mt={10} mb={3}>
            <ButtonClick
              type="submit"
              variant="contained"
              className="button submit"
              name="Submit"
              hover="#D5263F"
              loading={isButtonLoading}
            />
          </Box>
        </form>
      </Box>
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default StuProspective;
