import React, { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import CheckInHeader from "../Components/Header/CheckInHeader.tsx";
import PrivateRoute from "./PrivateRoute.tsx";
import { UndefinedRoute } from "../Pages/UndefinedRoute.tsx";
import Loader from "../Components/Loader.tsx";

const UniversityHome = React.lazy(
  () => import("../Pages/Home/UniversityHome.tsx")
);
const DelegatesPage = React.lazy(
  () => import("../Pages/University/Delegates.tsx")
);
const AddDelegate = React.lazy(
  () => import("../Pages/University/AddDelegate.tsx")
);
const EditDelegate = React.lazy(
  () => import("../Pages/University/EditDelegate.tsx")
);
const StudentList = React.lazy(() => import("../Pages/University/StudentList"));
const UniStudentRegistration = React.lazy(
  () => import("../Pages/University/UniStudentRegistration.tsx")
);
const StudentCheckin = React.lazy(
  () => import("../Pages/University/StudentCheckin.tsx")
);
const StudentInteractionFeedback = React.lazy(
  () => import("../Pages/University/StuInteractionFeedback.tsx")
);
const UniversityFeedback = React.lazy(
  () => import("../Pages/University/Universityfeedback.tsx")
);
const EventFeedback = React.lazy(
  () => import("../Pages/University/EventFeedback")
);

const UniversityRoutes = () => {
  const handleLogout = () => {
    sessionStorage.removeItem("universityName");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("universityid");
    sessionStorage.removeItem("interaction_id");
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
          <Route path="/login" element={<UniversityHome />} />
          <Route path="/" element={<PrivateRoute />}>
            <Route path="/" element={<UniversityHome />} />
            <Route path="/delegates" element={<DelegatesPage />} />
            <Route path="/add-delegate" element={<AddDelegate />} />
            <Route path="/edit-delegate" element={<EditDelegate />} />
            <Route path="/student-list" element={<StudentList />} />
            <Route path="/profile" element={<UniStudentRegistration />} />
            <Route path="/student-check-in" element={<StudentCheckin />} />
            <Route
              path="/student-interaction"
              element={<StudentInteractionFeedback />}
            />
            <Route path="/student-feedback" element={<UniversityFeedback />} />
            <Route path="/event-feedback" element={<EventFeedback />} />
          </Route>
          <Route path="/*" element={<UndefinedRoute />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default UniversityRoutes;
