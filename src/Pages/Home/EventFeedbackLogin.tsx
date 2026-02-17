import React from "react";
import { Box } from "@mui/material";
import "./Home.css";
import Event from "./Event";
import StudentFeedbackEvent from "../Event/StudentFeedbackEvent";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const EventFeedbackLogin = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  sessionStorage.removeItem("studentIds");
  return (
    <div
      className={`home-container ${isMediumScreen ? "tab-view-body" : ""} 
                  ${isLargeScreen ? "mini-laptop-body" : ""} 
                  ${isSmallScreen ? 'mobile-view-body' : ''}
              `}
    >
      <div className="left-right-box">
        <Box className="left-box" gap={3}>
          <Event />
        </Box>
        <Box className="right-box">
          <StudentFeedbackEvent />
        </Box>
      </div>
    </div>
  );
};
export default EventFeedbackLogin;
