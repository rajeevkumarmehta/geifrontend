// Importing necessary components and functions from libraries and local files
import { Typography } from "@mui/material";
import { TypographySet } from "../../Components/Typography";
import { useLocation, useNavigate } from "react-router-dom";
import ButtonClick from "../../Components/Buttons/ButtonClick.tsx";
import { useEffect, useState } from "react";
import UniversityRateStudent from "../../Components/Rating/UnivStudRating.tsx";
import "./University.css";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import GlobalSnackbar from "../../Components/SnackBar.tsx";
import { patchUniversityStudentInteraction } from "../../Services/UniversityServices.tsx";

// Defining a React functional component for University Feedback to Student
const UniversityFeedbackToStudent: React.FC = () => {
  const navigate = useNavigate(); //
  const [rating, setRating] = useState<number>(0);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)

  // Function to handle snackbar close event
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  // Hook to access theme object
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md")); // Hook to check for medium screen size
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  // Hook to access location object
  const location = useLocation();

  // Effect hook to update rating state when location state changes
  useEffect(() => {
    if (location.state) {
      const { updatedRating } = location.state;
      setRating(updatedRating);
    }
  }, [location.state]);

  // Retrieving interaction ID from session storage
  const interactedId = sessionStorage.getItem("interaction_id");

  // Getting current time and token from session storage
  const currentTime = new Date();
  const token = sessionStorage.getItem("token");

  // Object to hold updated rating data
  // const updatedRating = {
  //   university_feedback: rating,
  //   tstp: currentTime,
  // };

  // Function to handle rating change
  const handleRatingChange = (newRating: number) => {
    setRating(newRating);

    const updatedRating = {
      university_feedback: newRating,
      tstp: currentTime,
    };

    const fetchData = async () => {
      let headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      };
      await patchUniversityStudentInteraction(
        interactedId,
        updatedRating,
        headers
      )
        .then((res) => {
          // Handling success response
          setSnackbarMessage("Thank you for your valuable feedback.");
          setSnackbarSeverity("success");
          setSnackbarOpen(true);
          setTimeout(() => {
            navigate("/university/student-list");
          }, 2000);
          sessionStorage.removeItem("connect_univ_deligate");
        })
        .catch((error) => {
          // Handling error response
          console.log(error.message);
        });
      // setIsButtonLoading(false)
    };

    fetchData(); // Calling the function to fetch data
  };

  // Function to handle submission of rating
  // const handle = () => {
  //   // Checking if rating is provided
  //   if (rating === undefined || rating === null || rating === 0) {
  //     setSnackbarMessage("Please rate before submitting.");
  //     setSnackbarSeverity("error");
  //     setSnackbarOpen(true);
  //     return;
  //   } else {
  //     // Making API call to update rating
  //     setIsButtonLoading(true)
  //     const fetchData = async () => {
  //       let headers = {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       };
  //       await patchUniversityStudentInteraction(
  //         interactedId,
  //         updatedRating,
  //         headers
  //       )
  //         .then((res) => {
  //           // Handling success response
  //           setSnackbarMessage("Thank you for your valuable feedback.");
  //           setSnackbarSeverity("success");
  //           setSnackbarOpen(true);
  //           setTimeout(() => {
  //             navigate("/university/student-list");
  //           }, 2000);
  //           sessionStorage.removeItem("connect_univ_deligate");
  //         })
  //         .catch((error) => {
  //           // Handling error response
  //           console.log(error.message);
  //         });
  //       setIsButtonLoading(false)
  //     };

  //     fetchData(); // Calling the function to fetch data
  //   }
  // };

  // Rendering the UI components
  return (
    <>
      <div
        className={`universityfeedback-container 
        ${isMediumScreen ? "tab-universityfeedback" : ""}
        ${isSmallScreen ? "mobile-universityfeedback" : ""}
        `}
      >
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
            How do you rate the student interaction?
          </Typography>
          <div className="student-rating-outer">
            <UniversityRateStudent
              onRatingChange={handleRatingChange}
              ratingValue={rating}
            />
            {/* <div className="button-box">
              <ButtonClick
                className="done-btn"
                onClick={handle}
                name="Done"
                variant="contained"
                hover="#D5263F"
                loading={isButtonLoading}
              />
            </div> */}
          </div>
        </div>
      </div>
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default UniversityFeedbackToStudent;
