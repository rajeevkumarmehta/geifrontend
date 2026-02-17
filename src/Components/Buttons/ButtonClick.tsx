import React from "react";
import { Button } from "@mui/material";
import { styled } from "@mui/system";
import Loader from '../../Components/Loader'
// @ts-ignore
const StyledButton = styled(Button)(({ hover }) => ({
  "&:hover": {
    backgroundColor: hover,
    boxShadow: '3px 3px 7px grey;',
  },
}));

// @ts-ignore
const   ButtonClick = (props) => {
  const { type, sx, variant, className, name, onClick, hover, icon, disabled, loading } =
    props;

  return (
    <>
      <StyledButton
        type={type}
        sx={sx}
        variant={variant}
        className={className}
        onClick={onClick}
        disabled={disabled}
        // @ts-ignore
        hover={hover}
        startIcon={icon}
      >
        {loading ? <div className="button-loading">
          <Loader color='#fff' size="1.2rem" />
          {/* <div style={{ paddingTop: "15px" }}>Loading</div> */}
        </div> : name}
      </StyledButton>
    </>
  );
};

export default ButtonClick;
