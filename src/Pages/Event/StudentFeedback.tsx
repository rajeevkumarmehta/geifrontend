import { Typography } from "@mui/material";
import { TypographySet } from "../../Components/Typography";
import StudentRating from "../../Components/Rating/StudentRating";
import "../Student/CheckIn.css";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

const StudentFeedback = () => {
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));
  return (
    <>
      <div
        className={`studentfeedback-container 
        ${isMediumScreen ? "tab-studentfeedback" : ""}
        ${isSmallScreen ? "mobile-studentfeedback" : ""}
      `}
      >
        <div className="feedback-head">
          <TypographySet redText="Student" blackText="Feedback" />
        </div>
        <div className="rating-container">
          <Typography
            variant="h6"
            align="center"
            fontWeight="500"
            fontFamily="Montserrat, sans-serif"
            className="heading-feedback"
          >
            How was your experience with the event?
          </Typography>
          <div className="rating-outer">
            <StudentRating />
          </div>
        </div>
      </div>
    </>
  );
};
export default StudentFeedback;
