import React, { useEffect, useState } from "react";
import "../Common.css";
import {
  Box,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Rating,
  Typography,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { getEventFeedback } from "../../Services/UniversityServices";
import ButtonClick from "../Buttons/ButtonClick";
import {
  postFeedBackDataUniversity,
  patchFeedbackDataUniversity,
} from "../../Services/UniversityServices";
import { useNavigate } from "react-router-dom";
import GlobalSnackbar from "../SnackBar";
const labels = {
  1: "Poor",
  2: "Below expectation",
  3: "Average",
  4: "Above expectation",
  5: "Great",
};

interface CheckboxState {
  numberOfStudents: boolean;
  studentFit: boolean;
  logistics: boolean;
}
//@ts-ignore
function getLabelText(value) {
  //@ts-ignore
  return `${value} Star${value !== 1 ? "s" : ""}, ${labels[value]}`;
}

const UniversityFeedbackToEvent: React.FC = () => {
  const [value, setValue] = React.useState<any>(0);
  const [id, setId] = useState<number>();
  const [hover, setHover] = React.useState(-1);
  const [formIsActive, setFormIsActive] = React.useState(false);
  const [checkedItems, setCheckedItems] = useState<CheckboxState>({
    numberOfStudents: false,
    studentFit: false,
    logistics: false,
  });
  const [additionalComments, setAdditionalComments] = useState<string>();
  const [checkedArray, setCheckedArray] = useState<string[]>([]);
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState<string>("success");
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [isButtonLoading, setIsButtonLoading] = useState<boolean>(false)
  const navigate = useNavigate();

  let token = sessionStorage.getItem("token");
  useEffect(() => {
    let universityid = sessionStorage.getItem("universityid");
    let eventid = sessionStorage.getItem("eventId");
    const getFeedback = async () => {
      try {
        const response = await getEventFeedback(universityid, eventid, token);
        setId(response?.data.id);
        setValue(response?.data.rating);
        if (response?.data.rating < 4) {
          setFormIsActive(true);
        }
        if (response?.data) {
          const { improve, comments, rating } = response.data;

          // Populate rating
          setValue(rating);

          // Populate improvements checkboxes
          const improvements = improve ? improve.split(", ") : [];
          setCheckedArray(improvements);
          setAdditionalComments(comments);
          setCheckedItems({
            numberOfStudents: improvements.includes("numberOfStudents"),
            studentFit: improvements.includes("studentFit"),
            logistics: improvements.includes("logistics"),
          });
        }
      } catch (error: any) {
        console.log(error);
      }
    };
    getFeedback();
  }, [token]);
  //@ts-ignore
  const handleStar = (e, newValue) => {
    // e.preventDefault();
    setValue(newValue);
    //@ts-ignore
    if (newValue >= 4) {
      setFormIsActive(false);
    } else {
      setFormIsActive(true);
    }
  };

  const handleClose = () => {
    setSnackbarOpen(false);
  };
  const handle = async () => {
    const universityId: any = sessionStorage.getItem("universityid");
    const parsedId = parseInt(universityId);
    const eventId = sessionStorage.getItem("eventId");
    let imporveMent = "";
    if (checkedArray.length === 1) {
      imporveMent = checkedArray[0];
    } else if (checkedArray.length > 1) {
      imporveMent = checkedArray.join(", ");
    }
    const time = new Date();
    // console.log("university to the event", value);
    if (value === null || value === undefined || value === 0) {
      setSnackbarMessage("Please rate before submitting.");
      setSnackbarSeverity("error");
      setSnackbarOpen(true);
      return;
    } else {
      if (checkedArray.length === 0 && formIsActive) {
        setSnackbarMessage(
          "Please select at least one option in What can we improve."
        );
        setSnackbarSeverity("error");
        setSnackbarOpen(true);
        return;
      }
      if (!value || !id) {
        setIsButtonLoading(true)
        try {
          const config = {
            university_id: parsedId,
            improve: value > 3 ? "" : imporveMent,
            comments: value > 3 ? "" : additionalComments,
            rating: value,
            tstp: time,
            event_id: eventId,
          };
          // console.log(config);
          await postFeedBackDataUniversity(config, token).then((res) => {
            setSnackbarSeverity("success");
            setSnackbarMessage("Thank you for your valuable feedback.");
            setSnackbarOpen(true);
          });
          setTimeout(() => {
            navigate("/university/student-list");
          }, 2000);
        } catch (er) {
          console.log(er);
        }
        finally {
          setIsButtonLoading(false)
        }
      } else {
        setIsButtonLoading(true)
        try {
          const config = {
            university_id: parsedId,
            improve: value > 3 ? "" : imporveMent,
            comments: value > 3 ? "" : additionalComments,
            rating: value,
            tstp: time,
            event_id: eventId,
          };
          // console.log(config);
          await patchFeedbackDataUniversity(config, token, id).then((res) => {
            setSnackbarSeverity("success");
            setSnackbarMessage("Thank you for your valuable feedback.");
            setSnackbarOpen(true);
          });
          setTimeout(() => {
            navigate("/university/student-list");
          }, 2000);
        } catch (er) {
          console.log(er);
        }
        finally {
          setIsButtonLoading(false)
        }
      }
    }
  };

  const handleCheckboxChange = (name: keyof CheckboxState) => {
    setCheckedItems((prevCheckedItems) => ({
      ...prevCheckedItems,
      [name]: !prevCheckedItems[name],
    }));

    setCheckedArray((prevCheckedArray) => {
      if (checkedItems[name]) {
        // If checkbox is unchecked, remove it from the array
        return prevCheckedArray.filter((item) => item !== name);
      } else {
        // If checkbox is checked, add it to the array
        return [...prevCheckedArray, name];
      }
    });
  };

  const handleTextareaChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setAdditionalComments(event.target.value);
  };
  return (
    <>
      <Box className="ratingfeedback-container">
        <div className="rating-container">
          <Rating
            name="hover-feedback"
            value={value}
            precision={1}
            className="ratingfeedback-rating"
            getLabelText={getLabelText}
            onChange={(e, newValue) => handleStar(e, newValue)}
            onChangeActive={(event, newHover) => {
              setHover(newHover);
            }}
            emptyIcon={<StarIcon className="star-icon" fontSize="inherit" />}
          />
          {value !== null && (
            //@ts-ignore
            <Box className='rating-behaviour' fontWeight="bold">{labels[hover !== -1 ? hover : value]}</Box>
          )}
        </div>

        {formIsActive ? (
          <Box mt={6} className="form-container">
            <form>
              <Typography>What can we improve ?</Typography>
              <FormGroup className="form-group">
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        // color: "#D5263F",
                        "&.Mui-checked": {
                          color: "#D5263F",
                        },
                      }}
                      checked={checkedItems.numberOfStudents}
                      onChange={() => handleCheckboxChange("numberOfStudents")}
                    />
                  }
                  label="Number of Students"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        // color: "#D5263F",
                        "&.Mui-checked": {
                          color: "#D5263F",
                        },
                      }}
                      checked={checkedItems.studentFit}
                      onChange={() => handleCheckboxChange("studentFit")}
                    />
                  }
                  label="Student fit"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      sx={{
                        // color: "#D5263F",
                        "&.Mui-checked": {
                          color: "#D5263F",
                        },
                      }}
                      checked={checkedItems.logistics}
                      onChange={() => handleCheckboxChange("logistics")}
                    />
                  }
                  label="Logistics"
                />
              </FormGroup>
              <textarea
                //@ts-ignore
                rows="4"
                placeholder="Additional Comments"
                className="comment"
                value={additionalComments}
                onChange={handleTextareaChange}
              />
            </form>
          </Box>
        ) : (
          ""
        )}
        <div className="button-container">
          <ButtonClick
            onClick={handle}
            className="submit"
            name="Done"
            variant="contained"
            hover="#D5263F"
            loading={isButtonLoading}
          />
        </div>
      </Box>
      <GlobalSnackbar
        message={snackbarMessage}
        severity={snackbarSeverity}
        open={snackbarOpen}
        onClose={handleClose}
      />
    </>
  );
};

export default UniversityFeedbackToEvent;
