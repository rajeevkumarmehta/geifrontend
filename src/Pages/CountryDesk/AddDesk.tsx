import React, { useEffect, useState } from "react";
import "./CountryDesk.css";
import { Box, Checkbox, FormControl, Grid, InputLabel, ListItemText, MenuItem, OutlinedInput, Select, SelectChangeEvent } from "@mui/material";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Dropdown from "../../Components/Dropdown/Dropdown";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { useNavigate } from "react-router-dom";
import { TypographySet } from "../../Components/Typography";
import { useLocation } from "react-router-dom";
import GlobalSnackbar from "../../Components/SnackBar";
import {
  eventCountryDesks,
  patchStudentId,
} from "../../Services/StudentServices";
import { postCountryDeskStudentFastTrackUniversity } from "../../Services/CountryDeskServices";

const AddDesk = () => {
  const [studentData, setStudentData] = useState<any>();
  const [id, setId] = useState<number>(0);
  const [formData, setFormData] = useState({
    level_of_study: "",
    admission_year: 0,
    desk: [] as number[],
  });
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  if (studentData?.admission_year !== undefined) {
    var admissionYear = studentData?.admission_year;
  }

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [countryDesks, setCountryDesks] = useState<any>([]);
  const [selectedDesk, setSelectedDesk] = useState<string>("");   
  const [selectedOptions, setSelectedOptions] = useState<
    { compid: number; university: string }[]>([]);

  // console.log("selected options ==>", selectedOptions)

  const handleAdmissionYear = (value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      admission_year: parseInt(value),
    }));
  };

  const handleDesiredLevelOfStudy = (value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      level_of_study: value,
    }));
  };

  let selectedCountryDeskName: string;
  const handleCountryDesk = (value: any) => {
    let splitValue = value.split(",");
    selectedCountryDeskName = splitValue[1];
    setFormData((prevData) => ({
      ...prevData,
      desk: splitValue[0],
    }));
    // console.log("form data", formData);
    setSelectedDesk(selectedCountryDeskName);
  };

  const handleDeskChange = (
    event: SelectChangeEvent<string[]>
  ) => {
    const values = event.target.value as string[];
    const parsedDesks = values.map((val) => {
      const parsed = JSON.parse(val);
      return {
        compid: parsed.compid,
        university: parsed.university,
      };
    });

    // Filter to prevent mixing Learning Desk with others
    const isLearningDeskSelected = parsedDesks.some(
      (item) => item.university === 'Learning Desk'
    );

    let finalDesks = parsedDesks;

    if (isLearningDeskSelected) {
      // Only keep Learning Desk
      finalDesks = parsedDesks.filter(
        (item) => item.university === 'Learning Desk'
      );
    }

    setSelectedOptions(finalDesks);

    const pickedDesk = finalDesks.map((item) => item.compid);

    setFormData((prevData) => ({
      ...prevData,
      desk: pickedDesk,
    }));

    // setSelectedOptions(parsedDesks);

    // let pickedDesk = parsedDesks.map((item) => item.compid)

    // setFormData((prevData) => ({
    //   ...prevData,
    //   desk: pickedDesk,
    // }));
  };

  const location = useLocation();
  useEffect(() => {
    setStudentData(location.state?.data);
    setId(location.state?.data?.id);
    const fetch = async () => {
      const eventId = sessionStorage.getItem("eventId");
      try {
        const countryDeskData = await eventCountryDesks(eventId);
        const updatedCountryDesk = countryDeskData?.filter((desk:any) => desk.compid !== 344666)
        setCountryDesks(updatedCountryDesk);
      } catch (error: any) {
        console.log(error);
      }
    };
    fetch();
  }, [location.state]);

  const LevelOfStudyDropdown = (
    <Dropdown
      dropdownname="Desired level of study"
      id="study"
      labelId="study"
      backgroundColor="white"
      size="small"
      defaultValue={studentData ? studentData?.level_of_study : null}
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
      onChange={(value: any) => handleDesiredLevelOfStudy(value)}
    />
  );

  let date = new Date();
  let year = date.getFullYear();

  const yearAdmission = (year: number) => {
    let admissionyear: any = [];
    for (let i = 0; i < 5; i++) {
      var increaseyear = year + i;
      admissionyear.push(`${increaseyear}`);
    }
    return admissionyear;
  };

  let admYear = yearAdmission(year);

  const AdmissionYearDropdown = (
    <Dropdown
      dropdownname="Admission Year"
      id="study"
      labelId="study"
      backgroundColor="white"
      size="small"
      values={admYear}
      options={admYear}
      defaultValue={studentData ? admissionYear : ""}
      onChange={handleAdmissionYear}
    />
  );

  const addDeskHeader = [
    {
      id: "uniqueid",
      label: "Unique Id",
      align: "left",
    },
    {
      id: "student",
      label: studentData ? studentData?.uniqueid : "STUD1234",
      align: "left",
    },
  ];

  const addDeskRow = [
    {
      name: "Name",
      data: studentData
        ? studentData?.first_name + " " + studentData.last_name
        : "Student Name",
    },
    {
      name: "Email",
      data: studentData ? studentData?.email : "student@gmail.com",
    },
    {
      name: "Mobile Number",
      data: studentData ? studentData?.mobile : "1234567890",
    },
    {
      name: "Level of Study",
      data: LevelOfStudyDropdown,
    },
    {
      name: "Admission Year",
      data: AdmissionYearDropdown,
    },
    {
      name: "Registration Type",
      data: "Fast Track",
    },
    {
      name: "Status",
      data: studentData
        ? `Fast Track - ${studentData?.fast_track_status}`
        : "Fast Track - Pending",
    },
  ];

  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const checkTime =
      formData.desk.includes(343963)
        ? "learningzone_checktime"
        : "countrydesk_checktime";
    const values = {
      level_of_study: formData.level_of_study
        ? formData?.level_of_study
        : studentData?.level_of_study,
      admission_year: formData.admission_year
        ? formData.admission_year
        : studentData?.admission_year,
      [checkTime]: new Date().toISOString(),
      fast_track_status: "completed",
    };

    if (formData.desk.length !== 0) {
      setIsButtonLoading(true)
      await patchStudentId(id, values)
        .then((res) => {
          handlePost();
        })
        .catch((err) => {
          console.log(err);
        });
    }
    else {
      setSnackbarSeverity("error");
      setSnackbarMessage("Please select the Country Desk");
      setSnackbarOpen(true);
      return;
    }
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };

  const handlePost = async () => {
    let token = sessionStorage.getItem("token");
    let eventId = sessionStorage.getItem("eventId");
    let values = {
      eventid: eventId,
      university_id: formData?.desk,
      student_id: studentData.id,
    };
    const passedToNext = {
      universityid: formData?.desk,
      studentid: studentData?.id,
      desk: formData?.desk,
      selectcountrydesk: selectedOptions,
    };

    await postCountryDeskStudentFastTrackUniversity(token, values)
      .then((res) => {
        navigate("/country-desk/student-interaction", {
          state: { data: passedToNext },
        });
      })
      .catch((err) => {
        console.log(err);
      });
    setIsButtonLoading(false)
  };

  return (
    <>
      <Box className="add-desk-container">
        <div className="delegates-heading">
          <TypographySet redText="Add" blackText="Country Desk" />
        </div>

        <form onSubmit={handleSubmit}>
          <Box className="table-container" mt={1}>
            <TableContainer component={Paper} elevation={6}>
              <Table className="table-container" aria-label="simple table">
                <TableHead>
                  <TableRow>
                    {addDeskHeader?.map((item, index) => (
                      <TableCell
                        key={index}
                        //@ts-ignore
                        align={item.align}
                        sx={{ fontFamily: "Montserrat, sans-serif" }}
                      >
                        <b>{item.label}</b>
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody style={{ backgroundColor: "#f0f0f0" }}>
                  {addDeskRow.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                      <TableCell component="th" scope="row">
                        {row.name}
                      </TableCell>
                      <TableCell className="row-cell">{row.data}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>

          {/* <Box mt={5} mb={10}>
            <Dropdown
              dropdownname="Select Desk"
              id="study"
              labelId="desk"
              values={countryDesks?.map(
                (item: { compid: number; university: string }) =>
                  item?.compid + "," + item?.university
              )}
              options={countryDesks?.map(
                (item: { university: string }) => item?.university
              )}
              onChange={(value: any) => handleCountryDesk(value)}
            />
          </Box> */}

          <Box mt={5} mb={10}>
            <FormControl className="form-control" fullWidth>
              <InputLabel
                id="global-multiple-checkbox-label"
                sx={{
                  color: "#000",
                  "&.Mui-focused": {
                    color: "#d5263f",
                  },
                }}
              >
                Select Desk
              </InputLabel>
              <Select
                labelId="global-multiple-checkbox-label"
                id="global-multiple-checkbox"
                multiple
                value={selectedOptions.map((item) => JSON.stringify(item))}
                onChange={handleDeskChange}
                color="error"
                input={<OutlinedInput label="Select desk" />}
                renderValue={(selected) => (selected as string[])
                  .map((item) => JSON.parse(item).university)
                  .join(", ")}
              >
                {countryDesks?.map((item: { university: string, compid: number }, index: number) => {
                  const isChecked = selectedOptions.some(
                    (desk) => desk.compid === item.compid
                  );
                  const isLearningDesk = item.university === "Learning Desk";
                  const isLearningSelected = selectedOptions.some(
                    (selected) => selected.university === 'Learning Desk'
                  );

                  const isOtherSelected = selectedOptions.some(
                    (selected) => selected.university !== 'Learning Desk'
                  );

                  const shouldDisable =
                    (isLearningSelected && !isLearningDesk) || // "Learning Desk" selected → disable others
                    (isOtherSelected && isLearningDesk);  // Other desks selected → disable "Learning Desk"
                  return (
                    <MenuItem
                      key={index}
                      value={JSON.stringify({ compid: item.compid, university: item.university })}>
                      <Checkbox
                        sx={{
                          // color: "#D5263F",
                          "&.Mui-checked": {
                            color: "#D5263F",
                          },
                        }}
                        checked={isChecked}
                        disabled={shouldDisable}
                      // disabled={selectedOptions.some((selected) => selected.university !== 'Learning Desk') && item?.university === 'Learning Desk'}
                      />
                      <ListItemText
                        primary={
                          isLearningDesk ?
                            <span style={{ color: "#D5263F", fontWeight: "bold" }}>
                              {item?.university}
                            </span>
                            :
                            item?.university} />
                    </MenuItem>
                  )
                }
                )}
              </Select>
            </FormControl>
          </Box>

          <Box display="flex" justifyContent="end" mb={3}>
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

export default AddDesk;
