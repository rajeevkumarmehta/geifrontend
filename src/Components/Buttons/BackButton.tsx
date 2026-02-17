import React from "react";
import { useNavigate } from "react-router-dom";
import { Tooltip } from "@mui/material";
import "../Common.css";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
// @ts-ignore
export const Backbutton = ({ disable }) => {
  let navigate = useNavigate();
  const back = () => {
    navigate(-1);
  };
  return (
    <>
      <Tooltip title="Back">
        <button className="back" onClick={back} disabled={disable}>
          <ArrowBackRoundedIcon className="icon" />
        </button>
      </Tooltip>
    </>
  );
};
