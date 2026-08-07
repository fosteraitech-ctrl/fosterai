import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import AdminDashboard from "./components/Dashboard/Admin_Dashboard/Admin_Dashboard";
import ContactList from "./components/Dashboard/Admin_Dashboard/ContactList";
import AdminInternsList from "./components/Interns/InternsList";
import AdminInternApplications from "./components/Interns/InternApplications";
import AdminAddIntern from "./components/Interns/AddIntern";
import AdminEditIntern from "./components/Interns/EditInterns";
import AdminInternCourse from "./components/Interns/InternCourse";
import AdminPatientsProfile from "./components/Interns/PatientsProfile";
import AdminPatientSettings from "./components/Interns/Patient_Settings";
import StudentDetails from "./components/Interns/StudentDetails";
import StaffList from "./components/staff/StaffList";
import AddStaff from "./components/staff/Add-Staff";
import EditStaff from "./components/staff/EditStaff";
import StaffProfile from "./components/staff/StaffProfile";
import AdminCourseList from "./components/Course/CourseList";
import AdminAddCourse from "./components/Course/AddCourses";
import AdminEditCourse from "./components/Course/EditCourses";
import Setting from "./components/settings/Setting";
import Localization from "./components/settings/Localization";
import Settingsemail from "./components/settings/Settingsemail";
import Settingssocialmedia from "./components/settings/Settingssocialmedia";
import Settingssociallinks from "./components/settings/Settingssociallinks";
import Settingsseo from "./components/settings/Settingsseo";
import SettingsThem from "./components/settings/SettingsThem";
import SettingsChangePassword from "./components/settings/SettingsChangePassword";
import SettingsOthers from "./components/settings/SettingsOthers";
import CmsManager from "./components/cms/CmsManager";

const Approuter = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AdminDashboard />} />
          <Route path="/contactslist" element={<ContactList />} />

          <Route path="/applications" element={<AdminInternApplications />} />
          <Route path="/internslist" element={<AdminInternsList />} />
          <Route path="/addintern" element={<AdminAddIntern />} />
          <Route path="/editintern/:id" element={<AdminEditIntern />} />
          <Route path="/studentdetails/:id" element={<StudentDetails />} />
          <Route path="/intern-course" element={<AdminInternCourse />} />
          <Route path="/patientsprofile" element={<AdminPatientsProfile />} />
          <Route path="/patient-settings" element={<AdminPatientSettings />} />

          <Route path="/trainerlist" element={<StaffList />} />
          <Route path="/addtrainer" element={<AddStaff />} />
          <Route path="/edittrainers/:id" element={<EditStaff />} />
          <Route path="/staffprofile" element={<StaffProfile />} />

          <Route path="/courseslist" element={<AdminCourseList />} />
          <Route path="/addcourses" element={<AdminAddCourse />} />
          <Route path="/editappoinments/:id" element={<AdminEditCourse />} />

          <Route path="/settings" element={<Setting />} />
          <Route path="/localization" element={<Localization />} />
          <Route path="/settingsemail" element={<Settingsemail />} />
          <Route path="/settingssocialmedia" element={<Settingssocialmedia />} />
          <Route path="/settingssociallink" element={<Settingssociallinks />} />
          <Route path="/settingsseo" element={<Settingsseo />} />
          <Route path="/settingsthem" element={<SettingsThem />} />
          <Route path="/settingschangepassword" element={<SettingsChangePassword />} />
          <Route path="/settingsothers" element={<SettingsOthers />} />
          <Route path="/cms/:type" element={<CmsManager />} />

          <Route path="/login" element={<Navigate to="/" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <div className="sidebar-overlay"></div>
    </>
  );
};

export default Approuter;
