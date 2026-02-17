import { Typography } from "@mui/material";
import React from "react";

export const GlobalHeader = () => {
  return (
    <>
      <div className="student-interraction">
        <Typography
          variant="h4"
          align="center"
          color="white"
          style={{ padding: "1rem 0" }}
        >
          Global ED <sub style={{ color: "gainsboro" }}> Interraction</sub>
        </Typography>
      </div>
    </>
  );
};
