// @ts-ignore
import NotFound from "../Assets/404 Error-bro.svg";
import "./Style.css";
import { useLocation, useNavigate } from "react-router-dom";
import ButtonClick from "../Components/Buttons/ButtonClick.tsx";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

export const UndefinedRoute = () => {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const location = useLocation();

  const handle = () => {
    if (/\/student(\/|$)/.test(location.pathname)) {
      navigate('/student')
    }
    else if (/\/university(\/|$)/.test(location.pathname)) {
      navigate('/university')
    }
    else if (/\/country-desk(\/|$)/.test(location.pathname)) {
      navigate('/country-desk')
    }
    else if (/\/event(\/|$)/.test(location.pathname)) {
      navigate('/event')
    }
  };
  return (
    <>
      <div className={`undefined  ${isSmallScreen ? 'mobile-undefined' : ''} `}>
        <div className="notFound">
          <img src={NotFound} alt="Page not Found" />
        </div>
        <div className="go-back">
          <ButtonClick
            onClick={handle}
            name="Go to Home Page"
            variant="contained"
            className='back-btn'
            hover="#D5263F"
          />
        </div>

      </div>
    </>
  );
};
