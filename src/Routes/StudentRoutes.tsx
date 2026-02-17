import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import CheckInHeader from "../Components/Header/CheckInHeader";
import { StudentPrivateRoute } from "./PrivateRoute";
import { UndefinedRoute } from "../Pages/UndefinedRoute";
import Loader from "../Components/Loader.tsx";

const AddUniversity = React.lazy(
  () => import("../Pages/Student/AddUniversity")
);
const ContinueToFastTrack = React.lazy(
  () => import("../Pages/Student/ContinueToFastTrack")
);
const CheckIn = React.lazy(() => import("../Pages/Student/CheckIn"));
const StudentHome = React.lazy(() => import("../Pages/Home/StudentHome"));
const Ebadge = React.lazy(() => import("../Pages/Student/Ebadge"));
const StudentFastTrack = React.lazy(
  () => import("../Pages/Student/StudentFastTrack")
);
const StudentFeedback = React.lazy(
  () => import("../Pages/Event/StudentFeedback")
);

const StudentRoutes = () => {
  const handleLogout = () => {
    sessionStorage.removeItem("branchId");
    sessionStorage.removeItem("val");
    sessionStorage.removeItem("studentId");
    sessionStorage.removeItem("user");
    sessionStorage.removeItem("cityId");
  };
  return (
    <>
      <Suspense
        fallback={
          <div className="loading-box">
            <Loader size="2.5rem" />
            <div style={{ paddingTop: "15px" }}>Loading</div>
          </div>
        }
      >
        <CheckInHeader onLogout={handleLogout} />
        <Routes>
          <Route path="/check-in" element={<StudentHome />} />
          <Route path="/" element={<StudentPrivateRoute />}>
            <Route path="/" element={<StudentHome />} />
            <Route path="/profile" element={<CheckIn />} />
            <Route path="/university-selection" element={<AddUniversity />} />
            <Route
              path="continue-fast-track"
              element={<ContinueToFastTrack />}
            />
            <Route path="fast-track" element={<StudentFastTrack />} />
            <Route path="/ebadge" element={<Ebadge />} />
            <Route path="/feedback" element={<StudentFeedback />} />
          </Route>
          <Route path="/*" element={<UndefinedRoute />} />
        </Routes>
      </Suspense>
    </>
  );
};
export default StudentRoutes;
