import React from "react";
import "../Common.css";
import { Box, Rating } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

interface StudentRatingProps {
  onRatingChange: (newRating: number) => void;
  ratingValue: number;
}

const labels = {
  1: "Poor",
  2: "Below expectation",
  3: "Average",
  4: "Above expectation",
  5: "Great",
};
//@ts-ignore
function getLabelText(value) {
  //@ts-ignore
  return `${value} Star${value !== 1 ? "s" : ""}, ${labels[value]}`;
}

const UniversityRateStudent: React.FC<StudentRatingProps> = ({
  onRatingChange,
  ratingValue,
}) => {
  const [value, setValue] = React.useState(0);
  const [hover, setHover] = React.useState(-1);

  //@ts-ignore
  const handleStar = (e, newValue) => {
    setValue(newValue);
    onRatingChange(newValue);
  };
  return (
    <>
      <Box className="unistudrating-container">
        <Rating
          name="hover-feedback"
          value={ratingValue}
          precision={1}
          className="unistudrating-rating"
          getLabelText={getLabelText}
          onChange={(e, newValue) => handleStar(e, newValue)}
          //@ts-ignore
          onChangeActive={(event, newHover) => {
            setHover(newHover);
          }}
          emptyIcon={<StarIcon className="star-icon" fontSize="inherit" />}
        />
        {value !== null && (
          //@ts-ignore
          <Box className='rating-behaviour' fontWeight="bold">{labels[hover !== -1 ? hover : value]}</Box>
        )}
      </Box>
    </>
  );
};

export default UniversityRateStudent;
