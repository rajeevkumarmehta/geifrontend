import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token =
    sessionStorage.getItem("token") || sessionStorage.getItem("user");
  return token ? <Outlet /> : <Navigate to="login" />;
};

export default PrivateRoute;

export const StudentPrivateRoute = () => {
  const registered = sessionStorage.getItem("registered");
  const user = sessionStorage.getItem("user");
  if (user || registered) {
    return <Outlet />;
  } else {
    return <Navigate to="check-in" />;
  }
};

export const EventPrivateRoute = () => {
  const studentId = sessionStorage.getItem("studentIds");
  return studentId ? <Outlet /> : <Navigate to="feedback" />;
};
