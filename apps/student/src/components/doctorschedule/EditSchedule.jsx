/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { DatePicker } from "antd";
import FeatherIcon from "feather-icons-react";
import moment from 'moment';
import { Link, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import config from '../../services/apiConfig';

const EditSchedule = () => {
  const [activeTab, setActiveTab] = useState('details'); // Default to 'certificatenum' tab
  const { control, handleSubmit, register, reset } = useForm();
  const { id } = useParams();

  const [certNo, setCertNo] = useState('');
  const [trainee, setTrainee] = useState({
    fullName: "",
    emailAddress: "",
    phoneNumber: "",
    internsTechnology: "",
    startDate: null,
    endDate: null,
    CertificateNumber: "",
    FatherName: "",
    address: "",
    applyDate: null,
    collageName: "",
    coursesInterested: [],
    dateOfBirth: null,
    educationLevel: "",
    gender: "",
    photo: "",
    role: ""
  });

  const [error, setError] = useState(null);

  // Function to fetch trainee by certNo
  const fetchTrainee = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/admin/trainee/${certNo}`);
      if (!response.ok) throw new Error("Trainee not found");
      const data = await response.json();
      const t = data.trainee;

      setTrainee({
        fullName: t.fullName || "",
        emailAddress: t.emailAddress || "",
        phoneNumber: t.phoneNumber || "",
        internsTechnology: t.InternsTechnology || "",
        startDate: t.StartDate ? moment(t.StartDate) : null,
        endDate: t.EndDate ? moment(t.EndDate) : null,
        CertificateNumber: t.CertificateNumber || "",
        FatherName: t.FatherName || "",
        address: t.address || "",
        applyDate: t.applyDate ? moment(t.applyDate) : null,
        collageName: t.collageName || "",
        coursesInterested: t.coursesInterested || [],
        dateOfBirth: t.dateOfBirth ? moment(t.dateOfBirth) : null,
        educationLevel: t.educationLevel || "",
        gender: t.gender || "",
        photo: t.photo || "",
        role: t.role || ""
      });

      setError(null);
    } catch (err) {
      // setTrainee(null);
      setError(err.message);
    }
  };

  // Called when form is submitted
  const handleSearch = async (e) => {
    e.preventDefault(); // ✅ Prevent page reload
    fetchTrainee();      // ✅ Fetch trainee
  };



  const { data: traineeData } = useQuery({
    queryKey: ['trainee', id],
    queryFn: () => fetch(`${config.apiBaseUrl}/trainees/${id}`).then(res => res.json()),
    enabled: !!id // Only run this query if `id` exists
  });

  useEffect(() => {
    if (traineeData) {
      // Pre-fill the form with existing trainee data if editing
      reset({
        ...traineeData,
        dateOfBirth: traineeData.dateOfBirth ? moment(traineeData.dateOfBirth) : null,
        StartDate: traineeData.StartDate ? moment(traineeData.StartDate) : null,
        EndDate: traineeData.EndDate ? moment(traineeData.EndDate) : null,
        coursesInterested: traineeData.coursesInterested ? traineeData.coursesInterested.join(", ") : ""
      });
    }
  }, [traineeData, reset]);

  const [formData, setFormData] = useState({
    fullName: '',
    emailAddress: '',
    phoneNumber: '',
    coursesInterested: '',
    FatherName: '',
    collageName: '',
  });

  const [trainees, setTrainees] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmitByDetails = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setTrainee(null);

    try {
      const params = new URLSearchParams({
        ...formData,
        // If coursesInterested is a comma-separated string, leave it as is
        coursesInterested: formData.coursesInterested
      }).toString();

      const response = await fetch(`http://localhost:8080/api/admin/trainee?${params}`);
      const result = await response.json();

      if (!response.ok) throw new Error(result.message || 'Unknown error');

      setTrainees(result.trainee);
      reset()
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };





  return (
    <div>
      <Header />
      <Sidebar
        id="menu-item5"
        id1="menu-items5"
        activeClassName="edit-shedule"
      />
      <>
        <div className="page-wrapper">
          <div className="content">
            {/* Page Header */}
            <div className="page-header">
              <div className="row">
                <div className="col-sm-12">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="schedule.html">Doctor Shedule </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <i className="feather-chevron-right">
                        <FeatherIcon icon="chevron-right" />
                      </i>
                    </li>
                    <li className="breadcrumb-item active">Edit Schedule</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* /Page Header */}
            <div className="row">
              <div className="col-sm-12">
                <div className="card">
                  <div className="card-body">
                    <div className="row">
                      <div className="col-12">
                        <div className="form-heading">
                          <h4>Edit Schedule</h4>
                        </div>
                      </div>
                      <div className="w-full max-w-md mx-auto mt-10">
                        {/* Radio-style Tabs */}
                        <div className="row ">
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="flex border-b border-gray-300 mb-4">
                              <input
                                type="radio"
                                name="tabs"
                                value="details"
                                checked={activeTab === 'details'}
                                onChange={() => setActiveTab('details')}
                              />
                              <label className="flex-1 text-center cursor-pointer">
                                <div
                                  className={`p-2 text-sm font-medium border-b-2 transition ${activeTab === 'details'
                                    ? 'border-blue-600 text-blue-900'
                                    : 'border-transparent text-gray-500 bg-blue-900 hover:text-blue-600'
                                    }`}
                                >
                                  Search by Details
                                </div>
                              </label>
                            </div>
                          </div>
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="flex border-b border-gray-300 mb-4">
                              <input
                                type="radio"
                                name="tabs"
                                value="certificatenum"
                                checked={activeTab === 'certificatenum'}
                                onChange={() => setActiveTab('certificatenum')}
                              />
                              <label className="flex-1 text-center cursor-pointer">
                                <div
                                  className={`p-2 text-sm font-medium border-b-2 transition ${activeTab === 'certificatenum'
                                    ? 'border-blue-600 text-blue-600'
                                    : 'border-transparent text-gray-500 hover:text-blue-600'
                                    }`}
                                >
                                  Search by Certificate Number
                                </div>
                              </label>
                            </div>
                          </div>
                        </div>

                        {/* Account Tab Content */}
                        {activeTab === 'details' && (
                          <div className="row">
                            <div className="col-sm-12">
                              <div className="card">
                                <div className="card-body">
                                  <form onSubmit={handleSubmitByDetails}>
                                    <div className="row">
                                      <div className="col-12">
                                        <div className="form-heading">
                                          <h4>Intern Details</h4>
                                        </div>
                                      </div>
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>Full Name <span className="login-danger">*</span></label>
                                          <input
                                            name="fullName"
                                            className="form-control"
                                            type="text"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>


                                      {/* Email Address */}
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>Email Address <span className="login-danger">*</span></label>
                                          <input
                                            name="emailAddress"
                                            className="form-control"
                                            type="email"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>

                                      {/* Phone Number */}
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>Phone Number <span className="login-danger">*</span></label>
                                          <input
                                            name="phoneNumber"
                                            className="form-control"
                                            type="text"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>


                                      {/* College Name */}
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>College Name <span className="login-danger">*</span></label>
                                          <input
                                            name="collageName"
                                            className="form-control"
                                            type="text"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>

                                      {/* Courses Interested */}
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>Courses Interested <span className="login-danger">*</span></label>
                                          <input
                                            name="coursesInterested"
                                            className="form-control"
                                            type="text"
                                            placeholder="Enter courses separated by commas"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>

                                      {/* Father Name */}
                                      <div className="col-12 col-md-6 col-xl-6">
                                        <div className="form-group local-forms">
                                          <label>Father Name <span className="login-danger">*</span></label>
                                          <input
                                            name="FatherName"
                                            className="form-control"
                                            type="text"
                                            onChange={handleChange} required
                                          />
                                        </div>
                                      </div>


                                      {/* Submit Button */}
                                      <div className="col-12">
                                        <div className="doctor-submit text-end">
                                          <button type="submit" disabled={loading} className="btn btn-primary submit-form me-2">
                                            {id ? 'Update' : 'Submit'}
                                          </button>
                                          <button type="reset" className="btn btn-primary cancel-form">
                                            Cancel
                                          </button>
                                        </div>
                                      </div>
                                    </div>
                                  </form>

                                  {loading && <p>Loading...</p>}
                                  {error && <p style={{ color: 'red' }}>Error: {error}</p>}
                                  {trainees ? (<div className="card" style={{ display: "flex", gap: "20px", padding: "0px 10rem" }}>
                                    <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Trainee Certificate</h2>

                                    <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", marginBottom: "20px" }}>
                                      <div>
                                        <p><strong>Name:</strong> {trainees.fullName}</p>
                                        <p><strong>Certificate No:</strong> {trainees.CertificateNumber}</p>
                                        <p><strong>Father&#39;s Name:</strong> {trainees.FatherName}</p>
                                        <p><strong>Date of Birth:</strong> {trainees.dateOfBirth}</p>
                                        <p><strong>Gender:</strong> {trainees.gender}</p>
                                      </div>
                                      {trainees.photo !== "undefined" && (
                                        <img
                                          src={`http://localhost:8080/${trainees.photo}`}
                                          alt="Trainee"
                                          style={{ width: "150px", height: "auto", borderRadius: "10px", objectFit: "cover", border: "1px solid #ccc" }}
                                        />
                                      )}


                                    </div>

                                    <hr />

                                    <div style={{ marginBottom: "20px" }}>
                                      <h4>Contact Information</h4>
                                      <p><strong>Email:</strong> {trainees.emailAddress}</p>
                                      <p><strong>Phone:</strong> {trainees.phoneNumber}</p>
                                      <p><strong>Address:</strong> {trainees.address}</p>
                                    </div>

                                    <hr />

                                    <div style={{ marginBottom: "20px" }}>
                                      <h4>Education & Interests</h4>
                                      <p><strong>College:</strong> {trainees.collageName}</p>
                                      <p><strong>Education Level:</strong> {trainees.educationLevel}</p>
                                      <p><strong>Technology:</strong> {trainees.internsTechnology}</p>
                                      <p><strong>Courses Interested:</strong> {trainees.coursesInterested.join(', ')}</p>
                                    </div>

                                    <hr />

                                    <div style={{ marginBottom: "20px" }}>
                                      <h4>Application Details</h4>
                                      <p><strong>Apply Date:</strong> {trainees.applyDate}</p>
                                      <p><strong>Role:</strong> {trainees.role}</p>
                                    </div>

                                  </div>) : ("")}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* Password Tab Content */}
                        {activeTab === 'certificatenum' && (
                          <div className="row ">
                            <div className="container mt-4">
                              <h4>Search Trainee by Certificate Number</h4>
                              <form onSubmit={handleSearch} className="py-4">
                                <input
                                  type="text"
                                  className="form-control"
                                  value={certNo}
                                  onChange={(e) => setCertNo(e.target.value)}
                                  placeholder="Enter Certificate Number"
                                />
                                <div className="text-center">

                                  <button type="submit" className="btn btn-primary submit-form me-2 mt-2 text-center">Search</button> {/* not type="button" */}
                                </div>
                              </form>

                              {error && <div className="alert alert-danger">{error}</div>}

                              {certNo !== "" && trainee.CertificateNumber !== "" ? (<div className="card" style={{ display: "flex", gap: "20px", padding: "0px 10rem" }}>
                                <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Trainee Certificate</h2>

                                <div style={{ display: "flex", justifyContent: "space-between", gap: "20px", marginBottom: "20px" }}>
                                  <div>
                                    <p><strong>Name:</strong> {trainee.fullName}</p>
                                    <p><strong>Certificate No:</strong> {trainee.CertificateNumber}</p>
                                    <p><strong>Father&#39;s Name:</strong> {trainee.FatherName}</p>
                                    <p><strong>Date of Birth:</strong> {trainee.dateOfBirth?.format("DD-MM-YYYY")}</p>
                                    <p><strong>Gender:</strong> {trainee.gender}</p>
                                  </div>
                                  {trainee.photo !== "undefined" && (
                                    <img
                                      src={`http://localhost:8080/${trainee.photo}`}
                                      alt="Trainee"
                                      style={{ width: "150px", height: "auto", borderRadius: "10px", objectFit: "cover", border: "1px solid #ccc" }}
                                    />
                                  )}


                                </div>

                                <hr />

                                <div style={{ marginBottom: "20px" }}>
                                  <h4>Contact Information</h4>
                                  <p><strong>Email:</strong> {trainee.emailAddress}</p>
                                  <p><strong>Phone:</strong> {trainee.phoneNumber}</p>
                                  <p><strong>Address:</strong> {trainee.address}</p>
                                </div>

                                <hr />

                                <div style={{ marginBottom: "20px" }}>
                                  <h4>Education & Interests</h4>
                                  <p><strong>College:</strong> {trainee.collageName}</p>
                                  <p><strong>Education Level:</strong> {trainee.educationLevel}</p>
                                  <p><strong>Technology:</strong> {trainee.internsTechnology}</p>
                                  <p><strong>Courses Interested:</strong> {trainee.coursesInterested.join(', ')}</p>
                                </div>

                                <hr />

                                <div style={{ marginBottom: "20px" }}>
                                  <h4>Application Details</h4>
                                  <p><strong>Apply Date:</strong> {trainee.applyDate?.format("DD-MM-YYYY")}</p>
                                  <p><strong>Role:</strong> {trainee.role}</p>
                                </div>

                              </div>) : (
                                <p className="text-danger text-center">Enter Certificate Number To Find.</p>
                              )}

                            </div>
                          </div>

                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="notification-box">
            <div className="msg-sidebar notifications msg-noti">
              <div className="topnav-dropdown-header">
                <span>Messages</span>
              </div>
              <div className="drop-scroll msg-list-scroll" id="msg_list">
                <ul className="list-box">
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">R</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">Richard Miles </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item new-message">
                        <div className="list-left">
                          <span className="avatar">J</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">John Doe</span>
                          <span className="message-time">1 Aug</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">T</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            {" "}
                            Tarah Shropshire{" "}
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">M</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">Mike Litorus</span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">C</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            {" "}
                            Catherine Manseau{" "}
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">D</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            {" "}
                            Domenic Houston{" "}
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">B</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            {" "}
                            Buster Wigton{" "}
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">R</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            {" "}
                            Rolland Webber{" "}
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">C</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author"> Claire Mapes </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">M</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">Melita Faucher</span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">J</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">Jeffery Lalor</span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">L</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">Loren Gatlin</span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                  <li>
                    <Link to="chat.html">
                      <div className="list-item">
                        <div className="list-left">
                          <span className="avatar">T</span>
                        </div>
                        <div className="list-body">
                          <span className="message-author">
                            Tarah Shropshire
                          </span>
                          <span className="message-time">12:28 AM</span>
                          <div className="clearfix" />
                          <span className="message-content">
                            Lorem ipsum dolor sit amet, consectetur adipiscing
                          </span>
                        </div>
                      </div>
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="topnav-dropdown-footer">
                <Link to="chat.html">See all messages</Link>
              </div>
            </div>
          </div>
        </div>

      </>
    </div>
  );
};

export default EditSchedule;
