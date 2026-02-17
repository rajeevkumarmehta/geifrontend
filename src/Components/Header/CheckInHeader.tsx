import React, { useState, useEffect } from "react";
import "./CheckInHeader.css";
import logo from "../../Assets/TCG-New-Logo-2048x795.png";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import { Typography, Menu, MenuItem } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { HomeFn, LogOutFn, FeedBack } from "../Avatar";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

interface MenuItems {
  label: string;
  path: string;
}

interface CheckInHeaderProps {
  onLogout: () => void;
}

const CheckInHeader: React.FC<CheckInHeaderProps> = ({ onLogout }) => {
  const [menuItems, setMenuItems] = useState<MenuItems[]>([]);
  const location = useLocation();
  const theme = useTheme();
  const isMediumScreen = useMediaQuery(theme.breakpoints.down("md"));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  useEffect(() => {
    const pathname = location.pathname.toLowerCase().split("/");
    const pageName = pathname[1];
    let items: MenuItems[] = [];

    if (pageName.includes("student")) {
      items = [{ label: "Logout", path: "/student/check-in" }];
    } else if (pathname.includes("university")) {
      items = [
        { label: "Home", path: "/university/student-list" },
        { label: "Feedback", path: "/university/event-feedback" },
        { label: "Logout", path: "/university/login" },
      ];
    } else if (pathname.includes("country-desk")) {
      items = [
        { label: "Home", path: "/country-desk/student-list" },
        { label: "Logout", path: "/country-desk/login" },
      ];
    }
    setMenuItems(items);
  }, [location.pathname]);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    setAnchorEl(null);
    onLogout();
  };

  return (
    <div className={`logo 
                      ${isMediumScreen ? "tab-view-logo" : ""} 
                      ${isSmallScreen ? 'mobile-view-logo' : ''} 
                    `}>
      <img src={logo} alt="logo" className="lg" />
      {(sessionStorage.getItem("user") ||
        sessionStorage.getItem("universityName") ||
        sessionStorage.getItem("token")) && (
          <div className="header-container">
            <Typography variant="h6" gutterBottom className="text-container">
              Welcome{" "}
              <span className="university-text">
                {sessionStorage.getItem("user") ||
                  sessionStorage.getItem("universityName") ||
                  sessionStorage.getItem("fname")}
              </span>
            </Typography>
            <div className="icon-box-container">
              <IconButton
                onClick={handleClick}
                size="small"
                className="icon-box"
                aria-controls={anchorEl ? "account-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={Boolean(anchorEl) ? "true" : undefined}
              >
                <Avatar className="outer-avatar-icon">
                  {(sessionStorage.getItem("user") ||
                    sessionStorage.getItem("universityName") ||
                    sessionStorage.getItem("fname")) &&
                    sessionStorage.getItem("user")?.slice(0, 1).toUpperCase()}
                </Avatar>
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                id="account-menu"
                open={Boolean(anchorEl)}
                onClose={handleClose}
                onClick={handleClose}
                PaperProps={{
                  elevation: 0,
                  sx: {
                    overflow: "visible",
                    filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
                    mt: 1.5,
                    "& .MuiAvatar-root": {
                      width: 32,
                      height: 32,
                      ml: -0.5,
                      mr: 1,
                    },
                    "&::before": {
                      content: '""',
                      display: "block",
                      position: "absolute",
                      top: 0,
                      right: 14,
                      width: 10,
                      height: 10,
                      bgcolor: "background.paper",
                      transform: "translateY(-50%) rotate(45deg)",
                      zIndex: 0,
                    },
                  },
                }}
                transformOrigin={{ horizontal: "right", vertical: "top" }}
                anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
              >
                {menuItems.map((item, index) => (
                  <Link
                    to={item.path}
                    style={{ textDecoration: "none", color: "black" }}
                    className="link-box"
                    key={index}
                  >
                    <MenuItem
                      onClick={
                        item.label === "Logout" ? handleLogout : handleClose
                      }
                    >
                      <Avatar
                        className="inner-avtar-icon"
                        sx={{ background: "#d5263f" }}
                      >
                        {item.label === "Home" && <HomeFn />}
                        {item.label === "Logout" && <LogOutFn />}
                        {item.label === "Feedback" && <FeedBack />}
                      </Avatar>
                      {item.label}
                    </MenuItem>
                  </Link>
                ))}
              </Menu>
            </div>
          </div>
        )}
    </div>
  );
};

export default CheckInHeader;
