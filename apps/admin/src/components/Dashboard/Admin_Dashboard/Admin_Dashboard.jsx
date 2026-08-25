import FeatherIcon from "feather-icons-react";
import CountUp from "react-countup";
import { useQuery } from "@tanstack/react-query";
import Sidebar from "../../Sidebar";
import Header from "../../Header";
import { morning_img_01 } from "../../imagepath";
import config from "../../../services/apiConfig";
import { fetchTrainees, fetchTrainers, fetchCourses, fetchContacts } from "../../../services/Api";

import { Link } from 'react-router-dom';

const fetchPendingApplications = async () => {
  const response = await fetch(`${config.apiBaseUrl}/trainee?role=Intern&applicationStatus=pending`);
  if (!response.ok) throw new Error('Failed to fetch applications');
  return response.json();
};

const fetchCaseStudies = async () => {
  const response = await fetch(`${config.apiBaseUrl}/cms/projects`);
  if (!response.ok) throw new Error('Failed to fetch case studies');
  return response.json();
};

const StatCard = ({ icon, label, value, isLoading }) => (
  <div className="col-md-6 col-sm-6 col-lg-6 col-xl-4">
    <div className="dash-widget">
      <div className="dash-boxs comman-flex-center">
        <FeatherIcon icon={icon} size={18} />
      </div>
      <div className="dash-content dash-count flex-grow-1">
        <h4>{label}</h4>
        <h2>
          {isLoading ? '—' : <CountUp end={value || 0} duration={0.8} />}
        </h2>
      </div>
    </div>
  </div>
);

const Admin_Dashboard = () => {
  const { data: traineeData, isLoading: loadingInterns } = useQuery({ queryKey: ['dash-interns'], queryFn: fetchTrainees });
  const { data: applicationData, isLoading: loadingApplications } = useQuery({ queryKey: ['dash-applications'], queryFn: fetchPendingApplications });
  const { data: trainerData, isLoading: loadingTrainers } = useQuery({ queryKey: ['dash-trainers'], queryFn: fetchTrainers });
  const { data: courseData, isLoading: loadingCourses } = useQuery({ queryKey: ['dash-courses'], queryFn: fetchCourses });
  const { data: caseStudyData, isLoading: loadingCaseStudies } = useQuery({ queryKey: ['dash-case-studies'], queryFn: fetchCaseStudies });
  const { data: contactData, isLoading: loadingContacts } = useQuery({ queryKey: ['dash-contacts'], queryFn: fetchContacts });

  return (
    <>
      <Header />
      <Sidebar />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Admin Dashboard</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}
          <div className="good-morning-blk">
            <div className="row">
              <div className="col-md-6">
                <div className="morning-user">
                  <h2>
                    Good Morning, <span>Admin</span>
                  </h2>
                  <p>Manage interns, trainers, and courses from one place.</p>
                </div>
              </div>
              <div className="col-md-6 position-blk">
                <div className="morning-img">
                  <img src={morning_img_01} alt="#" />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <StatCard icon="users" label="Total Interns" value={traineeData?.trainees?.length} isLoading={loadingInterns} />
            <StatCard icon="file-text" label="Pending Applications" value={applicationData?.trainees?.length} isLoading={loadingApplications} />
            <StatCard icon="user-check" label="Team Members" value={trainerData?.trainers?.length} isLoading={loadingTrainers} />
            <StatCard icon="book-open" label="Internship Programs" value={courseData?.courses?.length} isLoading={loadingCourses} />
            <StatCard icon="briefcase" label="Case Studies" value={caseStudyData?.items?.length} isLoading={loadingCaseStudies} />
            <StatCard icon="mail" label="Contact Messages" value={contactData?.contacts?.length} isLoading={loadingContacts} />
          </div>
        </div>
      </div>
    </>
  );
};

export default Admin_Dashboard;
