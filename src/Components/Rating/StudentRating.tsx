import React, { useEffect, useState } from "react";
import "../Common.css";
import { Box, Rating } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import {
  getFeedbackDetail,
  patchFeedbackData,
  postFeedbackData,
} from "../../Services/StudentServices";
import ButtonClick from "../../Components/Buttons/ButtonClick";
import GlobalSnackbar from "../../Components/SnackBar";
import { useNavigate } from "react-router-dom";

// Define index signature for labels object
const labels: { [key: number]: string } = {
  1: "Poor",
  2: "Below expectation",
  3: "Average",
  4: "Above expectation",
  5: "Great",
};

// Function to get text label for each rating value
function getLabelText(value: number) {
  return `${value} Star${value !== 1 ? "s" : ""}, ${labels[value]}`;
}

const StudentRating = () => {
  const [value, setValue] = useState<number>(null || 0);
  const [hover, setHover] = useState(-1);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [isData, setIsData] = useState(false);
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const navigate = useNavigate();

  // Fetch feedback detail when component mounts
  useEffect(() => {
    const studentId: any = sessionStorage.getItem("studentIds");
    const id = parseInt(studentId);
    const feedbackGet = async () => {
      try {
        const result = await getFeedbackDetail(id);
        if (result !== null) {
          setValue(result?.rating);
          setIsData(true);
        }
      } catch (error: any) {
        console.log(error.message);
      }
    };
    feedbackGet();
  }, []);

  // Handle star rating change
  const handleStar = async (
    e: React.ChangeEvent<{}>,
    newValue: number | null
  ) => {
    e.preventDefault();
    // Ensure newValue is always of type number
    setValue(newValue ?? 0);
  };

  // Handle submission of feedback
  const handle = async () => {
    const studentId = parseInt(sessionStorage.getItem("studentIds") || "");
    const eventId = sessionStorage.getItem("eventId");
    const loginInTime = new Date();
    let config = {
      student_id: isNaN(studentId) ? null : studentId,
      feedbacklogintime: loginInTime,
      rating: value,
      eventid: eventId,
    };

    // Check if a rating has been provided
    if (value === null || value === undefined || value === 0) {
      setSnackbarMessage("Please rate before submitting.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
    } else {
      try {
        // If feedback data doesn't exist, post new feedback data, else patch existing feedback data
        setIsButtonLoading(true)
        if (!isData) {
          await postFeedbackData(config);
        } else {
          await patchFeedbackData(studentId, config);
        }
        setSnackbarMessage("Thank you for your rating!");
        setSnackbarSeverity("success");
        setSnackbarOpen(true);
        sessionStorage.removeItem("studentIds");
        setTimeout(() => {
          navigate("/event");
        }, 2000);
      } catch (error) {
        console.error("Error while handling feedback:", error);
      }
      finally {
        setIsButtonLoading(false)
      }
    }
  };

  // Close snackbar
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  return (
    <>
      {/* Star rating component */}
      <Box className="studentrating-container">
        <Rating
          name="hover-feedback"
          value={value}
          precision={1}
          className="studentrating-rating"
          getLabelText={getLabelText}
          onChange={(e, newValue) => handleStar(e, newValue)}
          onChangeActive={(event, newHover) => {
            setHover(newHover);
          }}
          emptyIcon={<StarIcon className="star-icon" fontSize="inherit" />}
        />
        {value !== null && (
          //@ts-ignore
          <Box fontWeight="bold" className='rating-behaviour'>{labels[hover !== -1 ? hover : value]}</Box>
        )}
      </Box>
      {/* Done button */}
      <div className="button-box">
        <ButtonClick
          onClick={handle}
          variant="contained"
          className="button done-btn"
          name="Done"
          hover="#D5263F"
          loading={isButtonLoading}
        />
      </div>
      {/* Snackbar for feedback submission result */}
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default StudentRating;
