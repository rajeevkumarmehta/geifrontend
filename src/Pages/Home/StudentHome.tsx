import React from "react";
import "./Home.css";
import { Box } from "@mui/material";
import StudentLogin from "../Student/StudentLogin.tsx";
import Event from "./Event.tsx";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const StudentHome = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down('lg'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <>
      <div className={`home-container 
                        ${isLargeScreen ? 'mini-laptop-body' : ''} 
                        ${isMediumScreen ? 'tab-view-body' : ''} 
                        ${isSmallScreen ? 'mobile-view-body' : ''}
                    `}>
        <div className="left-right-box">
          <Box className="left-box" gap={3}>
            <Event />
          </Box>
          <Box className="right-box">
            <StudentLogin />
          </Box>
        </div>
      </div>
    </>
  );
};

export default StudentHome;
