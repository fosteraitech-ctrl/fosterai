/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { favicon, imagesend } from "../imagepath";
import { DatePicker } from "antd";
import FeatherIcon from "feather-icons-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import Select from "react-select";
import { useForm } from "react-hook-form";
import { Button, TextField, CircularProgress } from '@mui/material';
import { toast } from 'sonner';
import config from '../../services/apiConfig';

const EditCourse = () => {
  const { id } = useParams();
  const { register, handleSubmit, setValue, formState: { errors }, watch } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [courseData, setCourseData] = useState(null);
  const [existingSyllabi, setExistingSyllabi] = useState([]);
  const [newPDFs, setNewPDFs] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const pdfFiles = droppedFiles.filter(file => file.type === 'application/pdf');

      if (pdfFiles.length !== droppedFiles.length) {
        toast.error('Only PDF files are allowed');
        return;
      }

      setNewPDFs(prev => [...prev, ...pdfFiles]);
    }
  };

  // Handle new PDF selection
  const handleNewPDFSelection = (event) => {
    const files = Array.from(event.target.files);
    setNewPDFs(prev => [...prev, ...files]);
  };

  // Remove new PDF
  const removeNewPDF = (indexToRemove) => {
    setNewPDFs(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  // Remove existing PDF
  const removeExistingPDF = (index) => {
    setExistingSyllabi(prev => prev.filter((_, i) => i !== index));
    toast.success('PDF removed from update list');
  };

  // Handle image file selection
  const handleImageSelection = (event) => {
    const file = event.target.files[0];
    setSelectedImage(file);
  };

  // Validate PDFs
  const validatePDFs = (fileList) => {
    if (!fileList || fileList.length === 0) return true;
    const filesArray = Array.from(fileList);

    const allPDFs = filesArray.every((file) => file.type === 'application/pdf');
    if (!allPDFs) return "All files must be PDF format";

    const validSizes = filesArray.every((file) => file.size <= 10 * 1024 * 1024);
    if (!validSizes) return "Each PDF file must be less than 10MB";

    return true;
  };

  useEffect(() => {
    if (!id) {
      console.error("ID is undefined. Cannot fetch course data.");
      toast.error("ID is undefined. Cannot fetch course data.");
      return;
    }

    // Fetch course data by ID
    const fetchCourseData = async () => {
      try {
        const response = await fetch(`${config.apiBaseUrl}/courses/${id}`);

        const data = await response.json();
        console.log("Response status:", data);
        if (!response.ok) {
          throw new Error(data.message || 'Error fetching course by ID');
        }

        // Store course data
        setCourseData(data.course);

        // Set form fields with the fetched data
        Object.keys(data.course).forEach((key) => {
          if (key === 'course_start_date' && data.course[key]) {
            // Format date for input field
            const date = new Date(data.course[key]).toISOString().split('T')[0];
            setValue(key, date);
          } else if (key !== 'course_syllabus') {
            setValue(key, data.course[key]);
          }
        });

        // Set existing syllabi
        if (data.course.course_syllabus && Array.isArray(data.course.course_syllabus)) {
          setExistingSyllabi(data.course.course_syllabus);
        }

        setLoading(false);
      } catch (error) {
        console.error('Failed to load course data:', error);
        toast.error('Failed to load course data');
        setLoading(false);
      }
    };

    fetchCourseData();
  }, [id, setValue]);

  const onSubmit = async (formData) => {
    try {
      const data = new FormData();

      // Add all form fields
      Object.keys(formData).forEach(key => {
        if (key === 'course_image' && formData[key] && formData[key][0]) {
          data.append(key, formData[key][0]);
        } else if (key === 'course_status') {
          data.append(key, formData[key] === "true" || formData[key] === true ? "true" : "false");
        } else if (key !== 'course_image') {
          data.append(key, formData[key]);
        }
      });

      existingSyllabi.forEach((pdfPath) => {
        data.append('course_syllabus', pdfPath);
      });

      // Add new PDFs
      newPDFs.forEach((file) => {
        data.append('course_syllabus', file);
      });

      const response = await fetch(`${config.apiBaseUrl}/course/${id}`, {
        method: 'PUT',
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Server Error Response:', errorData);
        throw new Error(errorData.message || 'Failed to update course');
      }

      console.log('Course updated successfully');
      toast.success('Course updated successfully!');
      navigate('/courseslist');
    } catch (error) {
      console.error('Failed to update course:', error);
      toast.error('Failed to update course');
    }
  };

  return (
    <div>
      <style jsx>{`
        .selected-files-container {
          max-height: 300px;
          overflow-y: auto;
        }
        
        .selected-file-item {
          background-color: #f8f9fa;
          border: 1px solid #dee2e6 !important;
          transition: all 0.2s ease;
        }
        
        .selected-file-item:hover {
          background-color: #e9ecef;
          border-color: #adb5bd !important;
        }
        
        .upload {
          display: inline-flex !important;
          align-items: center;
          gap: 0.5rem;
        }
        
        .file-name {
          font-weight: 500;
          color: #495057;
        }
        
        .drag-drop-area {
          border: 2px dashed #dee2e6;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
          background-color: #f8f9fa;
          transition: all 0.3s ease;
          margin-bottom: 10px;
        }
        
        .drag-drop-area.drag-active {
          border-color: #007bff;
          background-color: #e3f2fd;
          transform: scale(1.02);
        }
        
        .drag-drop-text {
          color: #6c757d;
          font-size: 14px;
        }
        
        .drag-drop-area:hover {
          border-color: #adb5bd;
          background-color: #e9ecef;
        }

        .existing-pdf-item {
          background-color: #e8f5e8;
          border: 1px solid #c3e6cb !important;
        }

        .new-pdf-item {
          background-color: #fff3cd;
          border: 1px solid #ffeaa7 !important;
        }
      `}</style>
      <Header />
      <Sidebar
        id="menu-item4"
        id1="menu-items4"
        activeClassName="edit-appoinment"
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
                      <Link to="#">Course </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <i className="feather-chevron-right">
                        <FeatherIcon icon="chevron-right" />
                      </i>
                    </li>
                    <li className="breadcrumb-item active">Edit Course</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* /Page Header */}
            {loading ? (
              <div className="row">
                <div className="col-12">
                  <div className="card">
                    <div className="card-body text-center py-5">
                      <div className="spinner-border text-primary" role="status">
                        <span className="visually-hidden">Loading...</span>
                      </div>
                      <p className="mt-2">Loading course data...</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="row">
                <div className="col-sm-12">
                  <div className="card">
                    <div className="card-body">
                      <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="row">
                          <div className="col-12">
                            <div className="form-heading">
                              <h4>Course Details</h4>
                            </div>
                          </div>

                          {/* Course Name */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Course Name</label>
                              <input
                                className="form-control"
                                type="text"
                                {...register("course_name", { required: true })}
                              />
                              {errors.course_name && (
                                <p className="text-danger">Course name is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Description */}
                          <div className="col-12 col-sm-12">
                            <div className="form-group local-forms">
                              <label>Description</label>
                              <textarea
                                className="form-control"
                                rows={3}
                                {...register("course_description", { required: true })}
                              />
                              {errors.course_description && (
                                <p className="text-danger">Description is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Duration */}
                          <div className="col-12 col-md-6 col-xl-4">
                            <div className="form-group local-forms">
                              <label>Course Duration (in hours)</label>
                              <input
                                className="form-control"
                                type="number"
                                {...register("course_duration", { required: true })}
                              />
                              {errors.course_duration && (
                                <p className="text-danger">Duration is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Price */}
                          <div className="col-12 col-md-6 col-xl-4">
                            <div className="form-group local-forms">
                              <label>Course Price (₹)</label>
                              <input
                                className="form-control"
                                type="number"
                                step="0.01"
                                {...register("course_price", { required: true })}
                              />
                              {errors.course_price && (
                                <p className="text-danger">Price is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Start Date */}
                          <div className="col-12 col-md-6 col-xl-4">
                            <div className="form-group local-forms">
                              <label>Start Date</label>
                              <input
                                className="form-control"
                                type="date"
                                {...register("course_start_date", { required: true })}
                              />
                              {errors.course_start_date && (
                                <p className="text-danger">Start Date is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Category */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Category</label>
                              <input
                                className="form-control"
                                type="text"
                                {...register("course_category", { required: true })}
                              />
                              {errors.course_category && (
                                <p className="text-danger">Category is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Status */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Status</label>
                              <select
                                className="form-control"
                                {...register("course_status")}
                              >
                                <option value={true}>Active</option>
                                <option value={false}>Inactive</option>
                              </select>

                              {errors.course_status && (
                                <p className="text-danger">Status is required.</p>
                              )}
                            </div>
                          </div>

                          {/* Course Image */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-top-form">
                              <label className="local-top">Course Image</label>
                              <div className="settings-btn upload-files-avator">
                                <input
                                  id="course_image"
                                  type="file"
                                  accept="image/png, image/jpeg, image/jpg"
                                  {...register("course_image")}
                                  onChange={(e) => {
                                    handleImageSelection(e);
                                    register("course_image").onChange(e);
                                  }}
                                  className="hide-input"
                                />
                                <label htmlFor="course_image" className="upload">
                                  <FeatherIcon icon="image" className="me-1" />
                                  Choose Image
                                </label>
                              </div>
                              <small className="text-muted">Select PNG, JPEG, or JPG image</small>

                              {/* Show current image */}
                              {courseData?.course_image && !selectedImage && (
                                <div className="mt-2">
                                  <small className="text-success">Current image: {courseData.course_image.split('/').pop()}</small>
                                </div>
                              )}

                              {/* Show selected new image */}
                              {selectedImage && (
                                <div className="mt-3">
                                  <div className="selected-file-item d-flex align-items-center p-2 border rounded">
                                    <FeatherIcon icon="image" className="text-primary me-2" size={16} />
                                    <div>
                                      <div className="file-name text-truncate" style={{ maxWidth: "200px" }}>
                                        {selectedImage.name}
                                      </div>
                                      <small className="text-muted">{formatFileSize(selectedImage.size)}</small>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Course Syllabus PDFs Management */}
                          <div className="col-12">
                            <div className="form-group local-top-form">
                              <label className="local-top">Course Syllabus PDFs</label>

                              {/* Existing PDFs */}
                              {existingSyllabi.length > 0 && (
                                <div className="mb-3">
                                  <h6 className="text-success">
                                    <FeatherIcon icon="check-circle" className="me-1" size={16} />
                                    Existing PDFs ({existingSyllabi.length}):
                                  </h6>
                                  <div className="selected-files-container">
                                    {existingSyllabi.map((pdfPath, index) => (
                                      <div key={index} className="selected-file-item existing-pdf-item d-flex align-items-center justify-content-between p-2 mb-2 border rounded">
                                        <div className="file-info d-flex align-items-center">
                                          <FeatherIcon icon="file-text" className="text-success me-2" size={16} />
                                          <div>
                                            <div className="file-name text-truncate" style={{ maxWidth: "300px" }}>
                                              {pdfPath.split('/').pop().replace(/%20/g, ' ')}
                                            </div>
                                            <small className="text-muted">Existing syllabus file</small>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          className="btn btn-sm btn-outline-danger"
                                          onClick={() => removeExistingPDF(index)}
                                          title="Remove existing PDF"
                                        >
                                          <FeatherIcon icon="trash-2" size={14} />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Add New PDFs */}
                              <div className="mb-3">
                                <h6 className="text-primary">
                                  <FeatherIcon icon="plus-circle" className="me-1" size={16} />
                                  Add New PDFs:
                                </h6>

                                {/* Drag and Drop Area for New PDFs */}
                                <div
                                  className={`drag-drop-area ${dragActive ? 'drag-active' : ''}`}
                                  onDragEnter={handleDrag}
                                  onDragLeave={handleDrag}
                                  onDragOver={handleDrag}
                                  onDrop={handleDrop}
                                >
                                  <div className="settings-btn upload-files-avator">
                                    <input
                                      id="new_course_pdfs"
                                      type="file"
                                      accept="application/pdf"
                                      multiple
                                      onChange={handleNewPDFSelection}
                                      className="hide-input"
                                    />
                                    <label htmlFor="new_course_pdfs" className="upload">
                                      <FeatherIcon icon="upload" className="me-1" />
                                      Choose PDF Files
                                    </label>
                                  </div>
                                  <div className="drag-drop-text text-center mt-2">
                                    <p className="mb-0">or drag and drop PDF files here</p>
                                  </div>
                                </div>
                                <small className="text-muted">Select multiple PDF files for course syllabus (Max 10MB each)</small>
                                <div className="mt-2 text-muted">
                                  Each PDF is shown as one trackable item in the student course tracker.
                                </div>
                              </div>

                              {/* Display New PDFs */}
                              {newPDFs.length > 0 && (
                                <div className="mb-3">
                                  <h6 className="text-warning">
                                    <FeatherIcon icon="clock" className="me-1" size={16} />
                                    New PDFs to Upload ({newPDFs.length}):
                                  </h6>
                                  <div className="selected-files-container">
                                    {newPDFs.map((file, index) => (
                                      <div key={index} className="selected-file-item new-pdf-item d-flex align-items-center justify-content-between p-2 mb-2 border rounded">
                                        <div className="file-info d-flex align-items-center">
                                          <FeatherIcon icon="file-plus" className="text-warning me-2" size={16} />
                                          <div>
                                            <div className="file-name text-truncate" style={{ maxWidth: "300px" }}>
                                              {file.name}
                                            </div>
                                            <small className="text-muted">{formatFileSize(file.size)} - Will be uploaded</small>
                                          </div>
                                        </div>
                                        <button
                                          type="button"
                                          className="btn btn-sm btn-outline-danger"
                                          onClick={() => removeNewPDF(index)}
                                          title="Remove from upload list"
                                        >
                                          <FeatherIcon icon="x" size={14} />
                                        </button>
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Summary */}
                              <div className="alert alert-info">
                                <FeatherIcon icon="info" className="me-2" size={16} />
                                <strong>Summary:</strong>
                                {existingSyllabi.length > 0 && (
                                  <span className="me-3">
                                    <span className="badge bg-success me-1">{existingSyllabi.length}</span>
                                    existing PDFs
                                  </span>
                                )}
                                {newPDFs.length > 0 && (
                                  <span>
                                    <span className="badge bg-warning me-1">{newPDFs.length}</span>
                                    new PDFs to upload
                                  </span>
                                )}
                                {existingSyllabi.length === 0 && newPDFs.length === 0 && (
                                  <span className="text-muted">No PDFs selected</span>
                                )}
                              </div>
                            </div>
                          </div>

                          <div className="col-12">
                            <div className="doctor-submit text-end">
                              <button type="submit" className="btn btn-primary submit-form me-2" disabled={loading}>
                                {loading ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Updating...
                                  </>
                                ) : (
                                  <>
                                    <FeatherIcon icon="save" className="me-1" size={16} />
                                    Update Course
                                  </>
                                )}
                              </button>
                              <Link to="/courseslist">
                                <button type="button" className="btn btn-secondary cancel-form">
                                  <FeatherIcon icon="x" className="me-1" size={16} />
                                  Cancel
                                </button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
          {/* <div className="notification-box">
            <div className="msg-sidebar notifications msg-noti">
              <div className="topnav-dropdown-header">
                <span>Messages</span>
              </div>
              <div className="drop-scroll msg-list-scroll" id="msg_list">
                <ul className="list-box">
                  <li>
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                    <Link to="#">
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
                <Link to="#">See all messages</Link>
              </div>
            </div>
          </div> */}
        </div>
        <div
          id="delete_patient"
          className="modal fade delete-modal"
          role="dialog"
        >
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
      </>
    </div>
  );
};

export default EditCourse;
