import { Typography } from "@mui/material";
// import { Backbutton } from "./Buttons/ButtonSubmit";
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import "./Common.css"
//@ts-ignore
export const TypographySet = ({ redText, blackText }) => {
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down('md'));
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  return (
    <>
      <div
        className={`heading-container ${isMediumScreen ? 'tab-heading-container' : ''} 
                  ${isSmallScreen ? 'mobile-heading-container' : ''}
                    `}>
        {/* <Backbutton /> */}
        <Typography
          variant="h3"
          color="#d5263f"
          align="left"
          className="heading-box"
        >
          {redText} <span className="black-head"> {blackText}</span>
        </Typography>
      </div>
    </>
  );
};
