import React from "react";
import { Typography } from "@mui/material";
import { TypographySet } from "../../Components/Typography";
import RatingFeedback from "../../Components/Rating/RatingFeedback";
import "./University.css";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const EventFeedback = () => {
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <>
      <div className={`eventfeedback-container 
                        ${isMediumScreen ? 'tab-eventfeedback' : ''}
                        ${isSmallScreen ? 'mobile-eventfeedback' : ''}
                      `}>
        <div className="feedback-head">
          <TypographySet redText="University" blackText="Feedback" />
        </div>
        <div className="rating-container">
          <Typography
            variant="h6"
            align="center"
            fontWeight="500"
            fontFamily="Montserrat, sans-serif"
            className="heading-feedback"
          >
            How was your experience at the event?
          </Typography>
          <div className="eventfeedback-outer">
            <RatingFeedback />
          </div>
        </div>
      </div>
    </>
  );
};

export default EventFeedback;
