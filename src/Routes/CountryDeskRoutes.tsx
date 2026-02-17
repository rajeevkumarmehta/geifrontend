import React, { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import CheckInHeader from "../Components/Header/CheckInHeader";
import PrivateRoute from "./PrivateRoute";
import { UndefinedRoute } from "../Pages/UndefinedRoute";
import Loader from "../Components/Loader.tsx";

const CountryDeskHome = React.lazy(
  () => import("../Pages/Home/CountryDeskHome")
);
const ForgotPassword = React.lazy(
  () => import("../Pages/CountryDesk/ForgotPassword")
);
const CountryDeskStudentList = React.lazy(
  () => import("../Pages/CountryDesk/CountryDeskStudentList")
);
const CDStudentRegistration = React.lazy(
  () => import("../Pages/CountryDesk/CDStudentRegistration")
);
const StuProspective = React.lazy(
  () => import("../Pages/CountryDesk/StuProspective")
);
const AddDesk = React.lazy(() => import("../Pages/CountryDesk/AddDesk"));
const CountryDeskRoutes = () => {
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("fname");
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
          <Route path="/login" element={<CountryDeskHome />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/" element={<PrivateRoute />}>
            <Route path="/" element={<CountryDeskHome />} />
            <Route path="/student-list" element={<CountryDeskStudentList />} />
            <Route path="/profile" element={<CDStudentRegistration />} />
            <Route path="/student-desk-selection" element={<AddDesk />} />
            <Route path="/student-interaction" element={<StuProspective />} />
          </Route>
          <Route path="/*" element={<UndefinedRoute />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default CountryDeskRoutes;
