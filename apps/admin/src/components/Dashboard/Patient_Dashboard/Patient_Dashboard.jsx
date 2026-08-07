/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import Header from "../../Header";
import Sidebar from "../../Sidebar";
import { Flex, Progress } from 'antd';

import FeatherIcon from "feather-icons-react";
//import CountUp from "react-countup";
import { Link, useParams } from "react-router-dom";
import "react-circular-progressbar/dist/styles.css";
//import HealthChart from "./HealthChart";
import { health_img, morning_img_03, doctor_dashboard_01, doctor_dashboard_02, doctor_dashboard_03, imagesend } from "../../imagepath";
import CountUp from "react-countup";
import "react-calendar/dist/Calendar.css";
import MarketAreaChart from "./HealthChart";
import Calendar from "react-calendar";
import { fetchCourses } from "../../../services/Api";
import {
  blogimg2
} from "../../imagepath";

import { Table } from 'antd';
import { useQuery } from '@tanstack/react-query';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import RadialBarChart from "./FullChart";
import config from "../../../services/apiConfig"; // Adjust the path as necessary


const Patient_Dashboard = () => {
  const [value, onChange] = useState(new Date());
  const getStoredTraineeId = () => {
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      try {
        const parsed = JSON.parse(userInfo);
        return parsed?._id || parsed?.trainee?._id || parsed?.user?._id || null;
      } catch (parseError) {
        console.error("Failed to parse userInfo from localStorage", parseError);
      }
    }

    return localStorage.getItem("traineeId") || localStorage.getItem("studentTraineeId") || null;
  };

  const fetchTraineeList = async () => {
    const response = await fetch(`${config.apiBaseUrl}/trainee`);
    if (!response.ok) {
      throw new Error('Failed to fetch trainees');
    }
    return response.json();
  };

  const { data: traineeListData, isLoading: isLoadingTrainees, error: traineeListError } = useQuery({
    queryKey: ['trainee-list'],
    queryFn: fetchTraineeList,
  });

  const selectedTraineeId =
    getStoredTraineeId() ||
    traineeListData?.trainees?.[0]?._id ||
    null;

  const fetchTraineeDetails = async () => {
    const response = await fetch(`${config.apiBaseUrl}/trainee/${selectedTraineeId}`);
    if (!response.ok) {
      throw new Error('Failed to fetch trainee');
    }
    return response.json();
  };

  const { data: traineeData, isLoading, error } = useQuery({
    queryKey: ['trainee', selectedTraineeId],
    queryFn: fetchTraineeDetails,
    enabled: !!selectedTraineeId,
  });


  const fetchCoursesArray = async () => {
    const response = await fetch(`${config.apiBaseUrl}/intern/assigned-courses/${traineeData.trainee._id}`);
    const responseData = await response.json();
    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }
    return responseData;
  }
  const { data: assignedCourse, isLoading: assignedCourseLoading, error: assignedCourseError } = useQuery({
    queryKey: ['assignedCourses'],
    queryFn: fetchCoursesArray,
    enabled: !!traineeData?.trainee?._id,
  });


  // Fetch assigned course data
  const { data: courseData, isLoading: courseLoading, error: courseError } = useQuery({
    queryKey: ['courses'],
    queryFn: fetchCourses,
  });
  const totalGrowth = courseData?.courses?.reduce((acc, course) => {
    return acc + (course.progress || 0);
  }, 0);

  const totalCourses = courseData?.courses?.length || 0;

  const averageGrowth = totalCourses > 0 ? (totalGrowth / totalCourses) : 0;

  // Columns for the Ant Design Table
  const columns = [
    {
      title: 'Course Name',
      dataIndex: 'course_name',
      sorter: (a, b) => (a.course_name || '').localeCompare(b.course_name || ''),
      render: (text, record) => (
        <>
          <h2 className="profile-image">
            <Link to="#" className="avatar avatar-sm me-2">
              <img
                className="avatar-img rounded-circle"
                src={record.course_image ? `${config.serverBaseUrl}${record.course_image}` : blogimg2}
                alt="Course Image"
              />
            </Link>
            <Link to="#">{record.course_name}</Link>
          </h2>
        </>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'course_category',
      sorter: (a, b) => (a.course_category || '').localeCompare(b.course_category || ''),  // Check for undefined and fallback to empty string
    },
    {
      title: 'Duration (hrs)',
      dataIndex: 'course_duration',
      sorter: (a, b) => (a.course_duration || 0) - (b.course_duration || 0),
    },
    {
      title: 'Status',
      dataIndex: 'course_status',
      render: (status) => (status ? 'Active' : 'Inactive'),
      sorter: (a, b) => (a.course_status ? 1 : 0) - (b.course_status ? 1 : 0),
    },
    {
      title: "",
      dataIndex: "FIELD8",
      render: (text, record) => (
        <div className="text-end">
          <div className="dropdown dropdown-action">
            <Link to="#" className="action-icon dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
              <i className="fas fa-ellipsis-v" />
            </Link>
            <div className="dropdown-menu dropdown-menu-end">
              <Link className="dropdown-item" to={`/editappoinments/${record._id}`}>
                <i className="far fa-edit me-2" /> Edit
              </Link>
            </div>
          </div>
        </div>
      ),
    },
  ];

  let dashboardMessage = null;

  if (isLoadingTrainees || isLoading) {
    dashboardMessage = "Loading trainee dashboard...";
  } else if (traineeListError) {
    dashboardMessage = `Error: ${traineeListError.message}`;
  } else if (error) {
    dashboardMessage = `Error: ${error.message}`;
  } else if (!selectedTraineeId || !traineeData?.trainee) {
    dashboardMessage = "No trainee data available.";
  }

  return (
    <>
      <Header />
      <Sidebar id="menu-item"
        id1="menu-items"
        activeClassName="Intern-dashboard" />
      <>
        <div className="page-wrapper">
          <div className="content">
            {/* Page Header */}
            <div className="page-header">
              <div className="row">
                <div className="col-sm-12">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="#">Dashboard </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <i className="feather-chevron-right">
                        <FeatherIcon icon="chevron-right" />
                      </i>
                    </li>
                    <li className="breadcrumb-item active">
                      Intern Dashboard
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* /Page Header */}
            {dashboardMessage ? (
              <div className="card">
                <div className="card-body">
                  <h4>{dashboardMessage}</h4>
                </div>
              </div>
            ) : (
              <>
            <div className="good-morning-blk">
              <div className="row">
                <div className="col-md-6">
                  <div className="morning-user">
                    <h2>
                      Good Morning, <span>{traineeData.trainee.fullName}</span>
                    </h2>
                    <p>Have a nice day at work</p>
                  </div>
                </div>
                <div className="col-md-6 position-blk">
                  <div className="morning-img">
                    <img src={morning_img_03} alt="#" />
                  </div>
                </div>
              </div>
            </div>
            <div className="doctor-list-blk">
              <div className="row">
                <div className="col-xl-4 col-md-8">
                  <div className="doctor-widget border-right-bg">
                    <div className="doctor-box-icon flex-shrink-0">
                      <img src={doctor_dashboard_01} alt="" />
                    </div>
                    <div className="doctor-content dash-count flex-grow-1">
                      <h4>
                        <CountUp delay={0.4} end={21} duration={0.6} />
                        <span className="counter-up"></span>
                        <span></span>
                      </h4>
                      <h5>Attendance</h5>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-md-8">
                  <div className="doctor-widget border-right-bg">
                    <div className="doctor-box-icon flex-shrink-0">
                      <img src={doctor_dashboard_02} alt="" />
                    </div>
                    <div className="doctor-content dash-count flex-grow-1">
                      <h4>
                        <CountUp delay={0.4} end={assignedCourse?.courses?.length || 0} duration={0.6} />
                        <span className="counter-up"></span>
                        <span></span>
                        {/* <span className="status-green">+40%</span> */}
                      </h4>
                      <h5>Courses</h5>
                    </div>
                  </div>
                </div>
                <div className="col-xl-4 col-md-8">
                  <div className="doctor-widget">
                    <div className="doctor-box-icon flex-shrink-0">
                      <img src={doctor_dashboard_03} alt="" />
                    </div>
                    <div className="doctor-content dash-count flex-grow-1">
                      <h4>
                        <CountUp delay={0.4} end={12} duration={0.6} />
                        <span className="counter-up"></span>
                        <span></span>
                        {/* <span className="status-green">+40%</span> */}
                      </h4>
                      <h5>Projects</h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="card">
              <div className="card-body d-flex align-items-center">
                <img
                  src={`${config.serverBaseUrl}/${traineeData.trainee.photo}`}
                  alt="Trainee"
                  className="rounded-circle me-3"
                  style={{ width: "80px", height: "80px", objectFit: "cover" }}
                />
                <div>
                  <p className="mb-1"><strong>Email:</strong> {traineeData.trainee.emailAddress}</p>
                  <p className="mb-1"><strong>Phone:</strong> {traineeData.trainee.phoneNumber}</p>
                  <p className="mb-1"><strong>Date of Birth:</strong> {traineeData.trainee.dateOfBirth ? String(traineeData.trainee.dateOfBirth).slice(0, 10) : 'Not available'}</p>
                  <p className="mb-1"><strong>Course:</strong> {assignedCourse?.courses?.map((course) => course.name).join(", ") || 'No courses assigned'}</p>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <Flex gap="50px" wrap>
                    {assignedCourse?.courses?.map(course => <Progress
                      key={course.id}
                      type="circle"
                      percent={course.progress}
                      format={() => <p style={{ fontSize: '20px', padding: "0 10px", margin: "auto" }}>{course.name} </p>} />)}
                    {/* <Progress type="circle" percent={75} />
                  <Progress type="circle" percent={100} /> */}
                  </Flex>
                </div>
              </div>
            </div>
            <div className="row">
              {/* <div className="col-12 col-md-12 col-lg-12 col-xl-7">
                <div className="card">
                  <div className="card-body">
                    <div className="chart-title patient-visit mb-0">
                      <h4>Static of your Health</h4>
                      <div className="income-value">
                        <p>
                          <span className="passive-view">
                            <i className="feather-arrow-up-right me-1" />
                            40%
                          </span>{" "}
                          vs last month
                        </p>
                      </div>
                      <div className="average-health">
                        <h5>
                          72bmp <span>Average</span>
                        </h5>
                      </div>
                    </div>
                    <div id="health-chart" />
                    <MarketAreaChart />
                  </div>
                </div>
              </div> */}
              <div className="col-12 col-md-12 col-xl-5">
                <div className="treat-box mb-2">
                  <div className="user-imgs-blk">
                    <div className="circle-bar circle-bar2">
                      <div className="circle-graph2" data-percent="66">
                        <div>
                          <Calendar
                            style={{ widht: "100%" }}
                            onChange={onChange}
                            value={value}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-12 col-md-6 col-xl-7 d-flex">
                <div className="card wallet-widget general-health">
                  <div className="circle-bar circle-bar2">
                    <div className="circle-graph2" data-percent={66}>
                      {/* <div style={{ width: 145, height: 150 }}>
                            <CircularProgressbar value={66} />
                          </div> */}
                      <RadialBarChart averageGrowth={averageGrowth} duration={10} />
                      <b>
                        <img src={health_img} alt="#" />
                      </b>
                    </div>
                  </div>
                  <div className="main-limit">
                    <p>Avarage Growth</p>
                    <h4>{averageGrowth}%</h4>
                    {/* <div className="income-value mt-2">
                      <p>
                        <span className="passive-view">
                          <i className="feather-arrow-up-right me-1">
                            <FeatherIcon icon="arrow-up-right" />
                          </i>
                          40%
                        </span>{" "}
                        vs last month
                      </p>
                    </div> */}
                  </div>
                </div>
              </div>
              {/* <div className="col-12 col-md-6 col-xl-5 mt-3">
                <div className="card top-departments">
                  <div className="card-header pb-0">
                    <h4 className="card-title mb-0">Notes</h4>
                  </div>
                  <div className="card-body pt-1">
                    <div className="note-checkit">
                      <label className="custom_check">
                        <input
                          type="checkbox"
                          name="select_specialist"
                          defaultChecked
                        />
                        <span className="checkmark" /> Take vitamin Tablet
                      </label>
                    </div>
                    <div className="note-checkit">
                      <label className="custom_check">
                        <input
                          type="checkbox"
                          name="select_specialist"
                          defaultChecked
                        />
                        <span className="checkmark" /> Add Appoinment
                      </label>
                    </div>
                    <div className="note-checkit">
                      <label className="custom_check">
                        <input type="checkbox" name="select_specialist" />
                        <span className="checkmark" /> Set a goal
                      </label>
                    </div>
                    <div className="note-checkit">
                      <label className="custom_check mb-0">
                        <input type="checkbox" name="select_specialist" />
                        <span className="checkmark" /> Add new weight
                      </label>
                    </div>
                  </div>
                </div>
              </div> */}
              <div className="row">
                <div className="col-md-12 col-lg-12 col-xl-12">
                  <div className="card card-table">
                    <div className="card-header pb-0">
                      <h4 className="card-title d-inline-block">Course List</h4>
                      <Link to="/courseslist" className="float-end patient-views">
                        Show all
                      </Link>
                    </div>
                    <div className="card-body">

                      <div className="table-responsive">
                        <Table
                          pagination={false}
                          columns={columns}
                          dataSource={courseData?.courses?.slice(0, 2)}
                          rowKey={(record) => record._id}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </>
            )}
          </div>


          <div id="delete_patient" className="modal fade delete-modal" role="dialog">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-body text-center">
                  <img src={imagesend} alt="#" width={50} height={46} />
                  <h3>Are you sure want to delete this ?</h3>
                  <div className="m-t-20">
                    {" "}
                    <Link to="#" className="btn btn-white me-2" data-bs-dismiss="modal">
                      Close
                    </Link>
                    <button type="submit" className="btn btn-danger">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    </>
  );
};

export default Patient_Dashboard;
