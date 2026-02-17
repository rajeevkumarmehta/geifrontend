import React from "react";
import { Snackbar } from "@mui/material";
import MuiAlert from "@mui/material/Alert";

interface SnackbarProps {
  severity: any;
  message: string;
  open: boolean;
  onClose: () => void;
}
const GlobalSnackbar: React.FC<SnackbarProps> = ({
  severity,
  message,
  open,
  onClose,
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={6000}
      onClose={onClose}
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
    >
      <MuiAlert
        elevation={6}
        variant="filled"
        onClose={onClose}
        severity={severity}
      >
        {message}
      </MuiAlert>
    </Snackbar>
  );
};

export default GlobalSnackbar;
