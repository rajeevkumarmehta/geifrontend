import { useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import "./CountryDesk.css";
import { CustomUserInput } from "../../Components/Input/InputField";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { useNavigate } from "react-router-dom";
import { TypographySet } from "../../Components/Typography";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import {
  getCounturyDeskStudentList,
  getSearchStudent,
} from "../../Services/CountryDeskServices";
// import GlobalSnackbar from "../../Components/SnackBar";
import Loader from "../../Components/Loader";
import RefreshIcon from "@mui/icons-material/Refresh";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
// import DialogContentText from '@mui/material/DialogContentText';

const CountryDeskStudentList = () => {
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const isExtraSmallScreen = useMediaQuery(theme.breakpoints.between(370, 450));
  const isSmallestScreen = useMediaQuery(theme.breakpoints.between(0, 370));
  const [searchStudent, setSearchStudent] = useState("");
  const [searchData, setSearchData] = useState<any>([]);
  // const [snackbarOpen, setSnackbarOpen] = useState(false);
  // const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  // const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isLoaderRunning, setIsLoaderRunning] = useState(true);
  const [open, setOpen] = useState(false);

  let navigate = useNavigate();
  const eventId: any = sessionStorage.getItem("eventId");
  const token = sessionStorage.getItem("token");
  useEffect(() => {
    fetch();
  }, []);
  const fetch = async () => {
    try {
      const result = await getCounturyDeskStudentList(eventId, token);
      setSearchData(result);
      setIsLoaderRunning(false);
    } catch (error: any) {
      console.log(error);
    }
  };
  let handleRefresh = () => {
    const fetch = async () => {
      setIsLoaderRunning(true);
      try {
        const result = await getCounturyDeskStudentList(eventId, token);
        setSearchData(result);
      } catch (error: any) {
        console.log(error);
      }
      setIsLoaderRunning(false);
    };
    fetch();
  };

  const handle = (item: any) => {
    navigate("/country-desk/student-desk-selection", { state: { data: item } });
  };

  // const handleClose = () => {
  //   setSnackbarOpen(false);
  // };

  const handleSearch = async () => {
    const eventId: any = sessionStorage.getItem("eventId");
    setIsLoaderRunning(true)
    if (searchStudent.trim() !== "") {
      // Make API call to fetch search results based on searchQuery
      const response = await getSearchStudent(eventId, searchStudent);
      if (Array.isArray(response) && response.length !== 0) {
        setSearchData(response);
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
        // let route = "/country-desk/student-list";
        // navigate("/country-desk/profile", { state: { prevRoute: route } });
      }
    } else {
      fetch();
    }
    setIsLoaderRunning(false)
  };

  const convertTime = (time: string) => {
    let change = new Date(time).toLocaleTimeString();
    return change;
  };

  const onKeyDownHandler: any = (e: any) => {
    if (e.keyCode === 13 && searchStudent !== '') {
      handleSearch()
    }
  };

  const handleSearchNavigate = () => {
    let route = "/country-desk/student-list";
    navigate("/country-desk/profile", { state: { prevRoute: route } });
  }

  const handleDialogClose = () => {
    setOpen(false)
    fetch();
    setSearchStudent('')
  }

  return (
    <>
      <Box
        className={`country-studlist-container
         ${isMediumScreen ? "tab-country-studlist" : ""}
         ${isSmallScreen ? 'mobile-country-studlist' : ''}
          ${isExtraSmallScreen ? 'small-mobile-country-studlist' : ''}
          ${isSmallestScreen ? 'smallest-mobile-country-studlist' : ''}
        `}
      >
        <div className="delegates-heading">
          <TypographySet redText="Student" blackText="List" />
        </div>
        <div className="search-box">
          {/* {
            (isExtraSmallScreen || isSmallestScreen) ?

              <CustomUserInput
                id="outlined"
                label="Student Search/Add University"
                placeholder="Registered Email Id OR Mobile Number OR Unique ID"
                fullWidth
                onKeyDown={(e) => onKeyDownHandler(e)}
                onChange={(e) => setSearchStudent(e.target.value)}
                value={searchStudent}
                searchButton={true}
                onClick={handleSearch}
              />
              : */}
          <>
            <CustomUserInput
              id="outlined"
              label="Student Search/Add Desk"
              placeholder="Registered Email Id OR Mobile Number OR Unique ID"
              fullWidth
              onKeyDown={(e) => onKeyDownHandler(e)}
              onChange={(e) => setSearchStudent(e.target.value)}
              value={searchStudent}
              searchButton={(isExtraSmallScreen || isSmallestScreen) ? true : false}
              onClick={((isExtraSmallScreen || isSmallestScreen) && searchStudent !== '') ? handleSearch : undefined}
            />
            {
              (isExtraSmallScreen || isSmallestScreen) ?
                null :
                <ButtonClick
                  onClick={searchStudent !== '' ? handleSearch : null}
                  name="Search"
                  className="search-btn"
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
              {`Get Started with "${searchStudent}", Register Now !!`}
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
        <Typography className="student-counting" align="right" mt={2} variant="body1">
          Total number of students : {searchData.length}
        </Typography>
        <Box className="table" sx={{ paddingTop: "0.3rem" }}>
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
                    <b>Action</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody className="table-body">
                {isLoaderRunning ? (
                  <TableRow>
                    <TableCell
                      colSpan={5}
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
                    {searchData.length !== 0 ? (
                      searchData.map((item: any, index: any) => {
                        return (
                          <TableRow key={index}>
                            <TableCell align="left">{index + 1}</TableCell>
                            <TableCell
                              component="th"
                              scope="row"
                              align="center"
                            >
                              {item?.uniqueid}
                            </TableCell>
                            <TableCell align="center">
                              {item?.first_name} {item?.last_name}
                            </TableCell>
                            <TableCell align="center">
                              {convertTime(item?.registrationdate)}
                            </TableCell>
                            <TableCell align="center">
                              <Button
                                variant="text"
                                sx={{ color: "#d5263f" }}
                                onClick={() => handle(item)}
                              >
                                <VisibilityIcon sx={{ color: "#d5263f" }} />
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })
                    ) : (
                      <TableRow>
                        <TableCell
                          colSpan={5}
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
        </Box>
      </Box>
      {/* <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      /> */}
    </>
  );
};

export default CountryDeskStudentList;
