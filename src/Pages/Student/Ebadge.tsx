import React, { useState, useEffect } from "react";
import { Box, Grid, Typography } from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { TypographySet } from "../../Components/Typography";
import {
  getFastTrackUniversities,
  getStudentData,
  participateUniversitiesList,
  EventData,
  formatToLocalMonth,
} from "../../Services/StudentServices";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import { useLocation, useNavigate } from "react-router-dom";
import Loader from "../../Components/Loader";
import "./AddUniversity.css";

const AddUniversity = () => {
  const [eventInfo, setEventInfo] = useState<any>(null);
  const [studylevel, setStudyLevel] = useState<any>(null);
  const [getUniversities, setGetUniversities] = useState<any[]>([]);
  const [uniList, setUniList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  const location = useLocation();
  const navigate = useNavigate();

  const eventId = sessionStorage.getItem("eventId");
  const studentId = sessionStorage.getItem("studentId");

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      try {
        const [
          eventInfoRes,
          studentDataRes,
          fastTrackUniversitiesRes,
          participateListRes,
        ] = await Promise.all([
          EventData(),
          getStudentData(studentId, eventId),
          getFastTrackUniversities(studentId, eventId),
          participateUniversitiesList(eventId),
        ]);

        setEventInfo(eventInfoRes);
        setStudyLevel(studentDataRes);
        setGetUniversities(fastTrackUniversitiesRes || []);
        setUniList(participateListRes || []);
      } catch (error) {
        console.error("Error while fetching data:", error);
      } finally {
        setLoading(false);
      }
    };

    if (eventId && studentId) {
      fetchAllData();
    }
  }, [eventId, studentId]);

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/");
  };

  const formatDate = (timestamp: string) => {
    if (!timestamp) return "";
    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    const date = new Date(timestamp);
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  return (
    <>
      <Box
        className={`selectuniversity-container 
          ${isLargeScreen ? "mini-laptop-selectuniversity" : ""}
          ${isMediumScreen ? "tab-selectuniversity" : ""}
          ${isSmallScreen ? "mobile-selectuniversity" : ""}
        `}
      >
        <TypographySet redText="Student" blackText="Badge" />
        <Grid container className="grid-container" justifyContent="center">
          <Grid item className="update-logout-container" md={6}>
            {loading ? (
              <div className="loading-box">
                <Loader size="2.5rem" />
              </div>
            ) : (
              eventInfo &&
              studylevel && (
                <Box className="qr-container">
                  <Box className="qr-data">
                    <Card className="card">
                      <CardContent className="qr-head">
                        <Typography
                          variant="body1"
                          textAlign="center"
                          className="left-head"
                        >
                          Global Ed Admissions <br />
                          <b>
                            {formatToLocalMonth(eventInfo?.startdate)}
                            {" - "}
                            {formatToLocalMonth(eventInfo?.enddate, 1, true)}
                          </b>
                          <br />
                          {eventInfo?.venue}
                        </Typography>
                      </CardContent>

                      <CardContent className="qr-mid">
                        <Box className="qr">
                          <Typography
                            sx={{ textTransform: "capitalize", width: '100%'}}
                            variant="h4"
                            color="black"
                            textAlign="center"
                            className="student-name"
                          >
                            {studylevel?.first_name} {studylevel?.last_name}
                          </Typography>

                          <Box mt={3}>
                            <Typography variant="subtitle1" color="black">
                              <b>Unique ID</b>: {studylevel?.uniqueid}
                            </Typography>
                            <Typography variant="subtitle1" color="black">
                              <b>Mobile</b>: {studylevel?.mobile}
                            </Typography>
                            <Typography variant="subtitle1" color="black">
                              <b>Date</b>: {formatDate(eventInfo?.event_date)}
                            </Typography>
                            <Typography variant="subtitle1" color="black">
                              <b>Venue</b>: {eventInfo?.venue}
                            </Typography>
                          </Box>
                        </Box>

                        <Box mt={3} ml={1}>
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              marginBottom: '10px'
                            }}
                          >
                            <b>University List:</b>
                            <b>Desk</b>
                          </div>
                          {getUniversities?.length > 0 &&
                            getUniversities.map((item, index) => (
                              <div
                                key={index}
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "center",
                                  marginTop: '5px'
                                }}
                              >
                                <Typography variant="body2">
                                  {index + 1}. {item?.university}
                                </Typography>
                                <Typography variant="body2" color="#d5263f">
                                  {uniList.find(
                                    (uni) => uni?.compid === item?.university_id
                                  )?.desk_number || ""}
                                </Typography>
                              </div>
                            ))}
                        </Box>
                      </CardContent>

                      <CardContent className="qr-bottom">
                        <Typography variant="body1" className="content-bottom">
                          Hosted by TCG
                        </Typography>
                      </CardContent>
                    </Card>
                  </Box>
                </Box>
              )
            )}
          </Grid>
        </Grid>
      </Box>

      {/* Bottom Buttons */}
      <Box
        display="flex"
        justifyContent="center"
        gap="1rem"
        alignItems="center"
        marginTop="2rem"
        marginBottom="2rem"
      >
        <ButtonClick
          className="button"
          variant="contained"
          name="Go to Home"
          hover="#D5263F"
          sx={{ backgroundColor: "#D5263F", width: "150px", height: "57px" }}
          onClick={handleLogout}
        />
        {location?.state?.value && (
          <ButtonClick
            className="button"
            variant="contained"
            name="Add more Universities"
            hover="#D5263F"
            sx={{ backgroundColor: "#D5263F", padding: "1rem", height: "57px" }}
            onClick={() => navigate("/student/continue-fast-track")}
          />
        )}
      </Box>

      {/* Thank you note */}
      <Typography
        variant="subtitle1"
        sx={{ margin: "3rem 0 1rem" }}
        color="red"
        textAlign="center"
      >
        Thank you for shortlisting universities to meet today! Please take a
        photograph/screenshot of your shortlisted universities so you have the
        desk numbers handy when you walk into the main hall!
      </Typography>
    </>
  );
};

export default AddUniversity;
