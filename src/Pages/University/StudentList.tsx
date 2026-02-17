import React, { useCallback, useEffect, useState } from "react";
import { CustomUserInput } from "../../Components/Input/InputField.tsx";
import DoneIcon from "@mui/icons-material/Done";
import CloseIcon from "@mui/icons-material/Close";
import Table from "@mui/material/Table";
import { TableBody, Tooltip, Typography } from "@mui/material";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";
import { TypographySet } from "../../Components/Typography.tsx";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import "./University.css";
import {
  getUniversityStudentList,
  searchStudentInUniversityGrid,
} from "../../Services/UniversityServices.tsx";
// import SnackBar from "../../Components/SnackBar.tsx";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import Loader from "../../Components/Loader.tsx";
import VisibilityIcon from "@mui/icons-material/Visibility";
import RefreshIcon from "@mui/icons-material/Refresh";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
// import DialogContentText from '@mui/material/DialogContentText';

interface StudentData {
  student: {
    id: number;
    first_name: string;
    arrivalcheckintime: string;
  };
  connect_univ_deligate: string;
  univ_desk_checkin_time: string;
}

const StudentList = () => {
  let navigate = useNavigate();
  const [studentList, setStudentList] = useState<StudentData[]>([]);
  const [search, setSearch] = useState("");
  // const [snackbarOpen, setSnackbarOpen] = useState(false);
  // const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  // const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isLoaderRunning, setIsLoaderRunning] = useState(true);
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.between(370, 450));
  const isSmallestScreen = useMediaQuery(theme.breakpoints.between(0, 370));
  const [open, setOpen] = useState(false);

  // console.log("student list", studentList)

  const ArrivalTime = studentList.map((data: any) => {
    if (data && data?.arrivalcheckintime) {
      const date = new Date(data?.arrivalcheckintime);
      const time = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      return time;
    } else {
      return "";
    }
  });

  const CheckInTime = studentList.map((data) => {
    if (data.univ_desk_checkin_time != null) {
      const date = new Date(data.univ_desk_checkin_time);
      const time = date.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      return time;
    } else {
      return data.univ_desk_checkin_time;
    }
  });

  const handleNext = (index: number) => {
    if (studentList[index]?.univ_desk_checkin_time && studentList[index]?.connect_univ_deligate === "yes") {
      navigate("/university/student-interaction", {
        state: studentList[index],
      });
    }
    else {
      navigate("/university/student-check-in", { state: studentList[index] });
    }

    // if (studentList[index]?.univ_desk_checkin_time) {
    //   navigate("/university/student-interaction", {
    //     state: studentList[index],
    //   });
    // } else {
    //   navigate("/university/student-check-in", { state: studentList[index] });
    // }
  };

  const universityid: any = sessionStorage.getItem("universityid");
  const eventid = sessionStorage.getItem("eventId");
  const token = sessionStorage.getItem("token");

  let headers = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
  const fetchData = useCallback(async () => {
    await getUniversityStudentList(eventid, universityid, null, headers)
      .then((res) => {
        if (res) {
          setStudentList(res);
          setIsLoaderRunning(false);
        } else {
          console.log("Did not get Response in every minutes");
        }
      })
      .catch((error) => {
        console.log(error.message);
      });
  }, [eventid, universityid]);
  useEffect(() => {
    fetchData();
  }, [fetchData]);

  let handleRefresh = () => {
    setIsLoaderRunning(true);
    fetchData();
  };

  // const handleClose = () => {
  //   setSnackbarOpen(false);
  // };

  const handleSearch = async () => {
    let id = parseInt(universityid);
    const token = sessionStorage.getItem("token");
    setIsLoaderRunning(true)
    if (search.trim() !== "") {
      const result = await searchStudentInUniversityGrid(
        id,
        eventid,
        search,
        token
      );
      if (Array.isArray(result) && result.length !== 0) {
        setStudentList(result);
      } else {
        setOpen(true);
        // setSnackbarMessage(
        //   "Sorry, student not found, please register."
        //   // "Sorry, student not found, please register at the Registration Counter or contact the Help Desk."
        // );
        // setSnackbarSeverity("error");
        // setSnackbarOpen(true);
        // setTimeout(() => {
        // }, 2000);

        // let route = "/university/student-list";
        // navigate("/university/profile", { state: { prevRoute: route } });
      }
    } else {
      fetchData();
    }
    setIsLoaderRunning(false)
  };

  const onKeyDownHandler: any = (e: any) => {
    if (e.keyCode === 13 && search !== '') {
      handleSearch()
    }
  };

  const handleSearchNavigate = () => {
    let route = "/university/student-list";
    navigate("/university/profile", { state: { prevRoute: route } });
  }

  const handleDialogClose = () => {
    setOpen(false)
    fetchData();
    setSearch('')
  }

  return (
    <>
      <div
        className={`student-list 
                      ${isMediumScreen ? "tab-studentlist" : ""}
                      ${isSmallScreen ? 'mobile-studentlist' : ''}
                      ${isExtraSmallScreen ? 'small-mobile-studentlist' : ''}
                      ${isSmallestScreen ? 'smallest-mobile-studentlist' : ''}
                  `}
      >
        <div className="student-list-head">
          <TypographySet redText="Student" blackText="List" />
        </div>
        <div className="student-search">

          {/* {
            (isExtraSmallScreen || isSmallestScreen) ?

              <CustomUserInput
                id="outlined"
                label="Student Search/Add University"
                placeholder="Registered Email Id OR Mobile Number OR Unique ID"
                fullWidth
                onKeyDown={(e) => onKeyDownHandler(e)}
                onChange={(e) => setSearch(e.target.value)}
                value={search}
                searchButton={true}
                onClick={handleSearch}
              />
              : */}
          <>
            <CustomUserInput
              id="outlined"
              label="Student Search/Add University"
              placeholder="Registered Email Id OR Mobile Number OR Unique ID"
              fullWidth
              onKeyDown={(e) => onKeyDownHandler(e)}
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              searchButton={(isExtraSmallScreen || isSmallestScreen) ? true : false}
              onClick={((isExtraSmallScreen || isSmallestScreen) && search !== '') ? handleSearch : undefined}
            />
            {
              (isExtraSmallScreen || isSmallestScreen) ?
                null :
                <ButtonClick
                  onClick={search !== '' ? handleSearch : null}
                  name="Search"
                  className="search-button"
                  variant="contained"
                  hover="#D5263F"
                />
            }

          </>

          {/* } */}
          <Dialog
            open={open}
            aria-labelledby="responsive-dialog-title"
            sx={{ backgroundColor: "transparent" }}
          >
            <DialogTitle>
              Not Found
            </DialogTitle>
            <DialogContent id="responsive-dialog-title" >
              {`Get Started with "${search}", Register Now !!`}
            </DialogContent>
            <DialogActions sx={{ paddingBottom: '15px' }}>
              <ButtonClick
                autoFocus
                onClick={handleDialogClose}
                name="Close"
                variant="contained"
                sx={{ backgroundColor: '#D5263F !important' }}
              />
              <ButtonClick
                autoFocus
                onClick={handleSearchNavigate}
                name="Go To Register"
                variant="contained"
                sx={{ backgroundColor: '#D5263F !important' }}
              />
            </DialogActions>
          </Dialog>
        </div>
        <Typography align="right" mt={2} variant="body1" className="student-counting">Total number of students : {studentList.length}</Typography>
        <div className="table">
          <TableContainer component={Paper} elevation={6}>
            <Table className="table-container" aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell align="left" className="head-cell">
                    <button onClick={handleRefresh} className="refresh-btn">
                      <RefreshIcon />
                    </button>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>#Unique ID</b>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>Name</b>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>Time</b>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>Interaction Status</b>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>University Met</b>
                  </TableCell>
                  <TableCell align="center" className="head-cell">
                    <b>Action</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody className="table-body">
                {isLoaderRunning ? (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="row-cell"
                      component="th"
                      scope="row"
                      align="center"
                    >
                      <div className="loader">
                        <Loader size="1.5rem" />
                      </div>
                    </TableCell>
                  </TableRow>
                ) : (
                  <>
                    {studentList.length !== 0 ? (
                      studentList.map((row: any, index) => {
                        // console.log("row", row)
                        return (
                          <TableRow key={`${row?.id}-${index}`}>
                            <TableCell align="left">{index + 1}</TableCell>
                            <TableCell
                              className="row-cell"
                              component="th"
                              scope="row"
                              align="center"
                            >
                              {row?.uniqueid || ""}
                            </TableCell>
                            <TableCell className="row-cell" align="center">
                              {row?.first_name} {row?.last_name}
                            </TableCell>
                            <TableCell className="row-cell" align="center">
                              {ArrivalTime[index]} <br />
                              {CheckInTime[index]}{" "}
                            </TableCell>
                            <TableCell className="row-cell" align="center">
                              {row?.connect_univ_deligate === "yes" ? (
                                <DoneIcon
                                  className="done-button"
                                  fontSize="large"
                                />
                              ) : (
                                <CloseIcon
                                  className="close-button"
                                  fontSize="large"
                                />
                              )}
                            </TableCell>
                            <TableCell className="row-cell" align="center">
                              {

                                // row?.university &&
                                // row?.interaction === true ? (
                                //   <DoneIcon
                                //     className="done-button"
                                //     fontSize="large"
                                //   />
                                // ) : 

                                row?.univ_desk_checkin_time ? (
                                  // "Met the Delegate"
                                  <DoneIcon
                                    className="done-button"
                                    fontSize="large"
                                  />
                                ) : (
                                  <CloseIcon
                                    className="close-button"
                                    fontSize="large"
                                  />
                                )}
                            </TableCell>
                            <TableCell className="row-cell" align="center">
                              <Button
                                variant="text"
                                onClick={() => handleNext(index)}
                                className="next-button"
                              >
                                <Tooltip title="View" placement="top">
                                  <VisibilityIcon fontSize="medium" />
                                </Tooltip>
                              </Button>
                            </TableCell>
                          </TableRow>
                        )

                      }
                      )
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={7}
                          className="row-cell"
                          component="th"
                          scope="row"
                          align="center"
                        >
                          {isLoaderRunning ? (
                            <div className="loader">
                              <Loader size="1.5rem" />
                            </div>
                          ) : (
                            "No records found"
                          )}
                        </TableCell>
                      </TableRow>
                    )}
                  </>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        </div>
      </div>
      {/* <SnackBar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      /> */}
    </>
  );
};

export default StudentList;
