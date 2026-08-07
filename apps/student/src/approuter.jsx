import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Login from "./components/pages/login";
import PatientDashboard from "./components/Dashboard/Patient_Dashboard/Patient_Dashboard";
import StudentPatientSettings from "./components/patients/Patient_Settings";
import CourseTracker from "./components/Course/CourseTracker";

const ProtectedCandidateRoute = ({ children }) => {
  const userInfo = localStorage.getItem("userInfo");
  return userInfo ? children : <Navigate to="/login" replace />;
};

const Approuter = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/patient-settings"
            element={
              <ProtectedCandidateRoute>
                <StudentPatientSettings />
              </ProtectedCandidateRoute>
            }
          />
          <Route
            path="/"
            element={
              <ProtectedCandidateRoute>
                <PatientDashboard />
              </ProtectedCandidateRoute>
            }
          />
          <Route
            path="/course-tracker"
            element={
              <ProtectedCandidateRoute>
                <CourseTracker />
              </ProtectedCandidateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
      <div className="sidebar-overlay"></div>
    </>
  );
};

export default Approuter;
