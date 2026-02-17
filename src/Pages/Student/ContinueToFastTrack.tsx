import React, { useEffect, useState } from "react";
import { TypographySet } from "../../Components/Typography";
import { useMemo } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { getStudentData, patchStudentId } from "../../Services/StudentServices";
import Dropdown from "../../Components/Dropdown/Dropdown";
import { Box } from "@mui/material";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import "./AddUniversity.css";
import { useNavigate } from "react-router-dom";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import GlobalSnackbar from "../../Components/SnackBar";

const ContinueToFastTrack = () => {

  const [studentData, setStudentData] = useState<any>("");
  const [formData, setFormData] = useState({
    level_of_study: "",
    admission_year: 0,
  });
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<string>("success");
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");

  const navigate = useNavigate();
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const eventId = sessionStorage.getItem("eventId");
  const studentId: any = sessionStorage.getItem("studentId");
  useEffect(() => {
    try {
      const fetch = async () => {
        let response = await getStudentData(studentId, eventId);
        setStudentData(response);
      };
      fetch();
    } catch (err) {
      console.log(err);
    }
  }, [eventId, studentId]);
  const handleDesiredLevelOfStudy = (value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      level_of_study: value,
    }));
  };

  const handleAdmissionYear = (value: any) => {
    setFormData((prevData) => ({
      ...prevData,
      admission_year: parseInt(value),
    }));
  };
  const LevelOfStudyDropdown = (
    <Dropdown
      dropdownname="Desired level of study"
      id="study"
      labelId="study"
      backgroundColor="white"
      size="small"
      defaultValue={studentData && studentData?.level_of_study}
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
  const checkinHeader = useMemo(
    () => [
      { id: "uniqueid", label: "Unique Id", align: "" },
      {
        id: studentData?.uniqueid,
        label: studentData?.uniqueid,
        align: "left",
      },
    ],
    [studentData]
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
      defaultValue={studentData && studentData.admission_year}
      onChange={handleAdmissionYear}
    />
  );
  const updatedRows = useMemo(
    () => [
      {
        id: "Name",
        data: studentData
          ? studentData?.first_name + " " + studentData?.last_name
          : null,
      },
      {
        id: "Level Of Study",
        data: LevelOfStudyDropdown,
      },
      {
        id: "Addmission Year",
        data: AdmissionYearDropdown,
      },
      {
        id: "Registration Type",
        data: `Fast Track`,
      },
      {
        id: "Status",
        data: `Fast Track - ${studentData?.fast_track_status}`,
      },
    ],
    [studentData, AdmissionYearDropdown]
  );
  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const updatedFormData = {
      level_of_study:
        formData.level_of_study || studentData?.level_of_study || "",
      admission_year:
        formData.admission_year || studentData?.admission_year || 0,
    };
    setIsButtonLoading(true)
    await patchStudentId(studentId, updatedFormData)
      .then(() => {
        setSnackbarMessage("Data updated Successfully");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        setTimeout(() => {
          navigate("/student/fast-track");
        }, 2000);
      })
      .catch((err: any) => {
        console.log(err);
      })
    setIsButtonLoading(false)
  };

  // Function to handle closing snackbar
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      <div className={`${isSmallScreen ? 'mobile-continue-fast-track' : ''}`}>
        <div className="interaction-head">
          <TypographySet redText="Continue" blackText="Fast Track" />
        </div>
        <div className="updated-checkin">
          <form onSubmit={handleSubmit}>
            <TableContainer component={Paper} elevation={6}>
              <Table className="table-container" aria-label="simple table">
                <TableHead>
                  <TableRow>
                    {checkinHeader?.map((item, index) => {
                      return (
                        <TableCell
                          key={index}
                          className="row-cell"
                          sx={{ fontFamily: "Montserrat, sans-serif" }}
                        >
                          <b>{item.label}</b>
                        </TableCell>
                      );
                    })}
                  </TableRow>
                </TableHead>
                <TableBody
                  className="updatedrows-body"
                  style={{ backgroundColor: "#f0f0f0" }}
                >
                  {updatedRows.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell
                        component="th"
                        scope="row"
                      >
                        {row.id}
                      </TableCell>
                      <TableCell>{row.data}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box display="flex" justifyContent="end" mb={3}>
              <ButtonClick
                type="submit"
                variant="contained"
                className="button submit"
                name="Continue To Fast Track"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </Box>
          </form>
        </div>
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
export default ContinueToFastTrack;
