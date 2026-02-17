import React from "react";
import "./Home.css";
import { Box } from "@mui/material";
import CountryDesk from "../CountryDesk/CountryDesk.tsx";
import Event from "./Event.tsx";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

const UniversityHome = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down('lg'));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  //@ts-ignore
  return (
    <>
      <div  className={`home-container ${isMediumScreen ? 'tab-view-body' : ''}
                       ${isLargeScreen ? 'mini-laptop-body' : ''} 
                       ${isSmallScreen ? 'mobile-view-body' : ''}
                       `}>
        <div className="left-right-box">
          <Box className="left-box" gap={3}>
            <Event/>
          </Box>
          <Box className="right-box">
            <CountryDesk />
          </Box>
        </div>
      </div>
    </>
  );
};

export default UniversityHome;

