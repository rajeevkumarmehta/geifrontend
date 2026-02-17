import React from "react";
import { Routes, Route } from "react-router-dom";
import EventFeedbackLogin from "../Pages/Home/EventFeedbackLogin";
import CheckInHeader from "../Components/Header/CheckInHeader";
import StudentFeedback from "../Pages/Event/StudentFeedback";
import { EventPrivateRoute } from "./PrivateRoute";
import { UndefinedRoute } from "../Pages/UndefinedRoute";

const EventFeedbackRoutes = () => {
  const handleLogout = () => {
    // console.log("logout");
  };
  return (
    <>
      <CheckInHeader onLogout={handleLogout} />
      <Routes>
        <Route path="/feedback" element={<EventFeedbackLogin />} />
        <Route path="/" element={<EventPrivateRoute />}>
          <Route path="/" element={<EventFeedbackLogin />} />
          <Route path="/student-feedback" element={<StudentFeedback />} />
        </Route>
        <Route path="/*" element={<UndefinedRoute />} />
      </Routes>
    </>
  );
};
export default EventFeedbackRoutes;