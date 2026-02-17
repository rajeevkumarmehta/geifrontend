import React from "react";
import ForgotPasswordCountryDesk from "../../Components/ForgotPasswords/Forgotpassword";
import Event from "../Home/Event";
import "../Home/Home.css";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Box } from "@mui/material";

const ForgotPassword = () => {
  const theme = useTheme();
  const isLargeScreen = useMediaQuery(theme.breakpoints.down("lg"));
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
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
          <ForgotPasswordCountryDesk />
        </Box>
      </div>
    </div>
  );
};

export default ForgotPassword;
