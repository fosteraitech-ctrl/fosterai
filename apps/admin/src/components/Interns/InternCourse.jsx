/* eslint-disable no-unused-vars */
import Header from '../Header';
import Sidebar from '../Sidebar';
import FeatherIcon from 'feather-icons-react';
import { Link } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { Table } from "antd";
import { toast } from 'sonner';
import config from '../../services/apiConfig';
import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchTrainees, fetchCourses } from "../../services/Api";
import { useQueryClient } from '@tanstack/react-query';



const processTableData = (assignments) => {
  const grouped = {};
  assignments.forEach(item => {
    const courseId = item.courseId; // Depending on your API response structure
    if (!grouped[courseId]) {
      grouped[courseId] = { courseName: item.courseName, items: [] };
    }
    grouped[courseId].items.push({
      ...item,
      trainee: item.trainee || item.traineeId || null,
      course: item.course || item.courseId || null,
    });
  });

  const tableData = [];
  Object.values(grouped).forEach(group => {
    group.items.forEach((item, index) => {
      tableData.push({
        ...item,
        courseName: group.courseName,
        rowSpan: index === 0 ? group.items.length : 0,
      });
    });
  });

  return tableData;
};


// services/api.js
export const fetchAssignedCourse = async () => {
  const response = await fetch(`${config.apiBaseUrl}/admin/course`);
  const data = await response.json(); // Log the URL being fetched

  if (!response.ok) {
    throw new Error('Failed to fetch assigned courses');
  }
  return data;
};


const deleteTask = async (id) => {
  // Log the ID being deleted
  if (!id) {
    throw new Error('Task ID is required for deletion');
  }
  const response = await fetch(`${config.apiBaseUrl}/admin/course/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete task');
  }
  return response.json();
};

const InternCourse = () => {
  const { data: traineeData } = useQuery({
    queryKey: ['trainees'],
    queryFn: fetchTrainees,
  });


  const { data: courseData } = useQuery({
    queryKey: ['courses'],
    queryFn: fetchCourses,
  });

  const { data: assignedCourseData } = useQuery({
    queryKey: ['assignedCourses'],
    queryFn: fetchAssignedCourse,
  });


  const tableData = assignedCourseData?.assignments ? processTableData(assignedCourseData.assignments) : [];

  // Initialize useForm hook
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const queryClient = useQueryClient(); // Add this inside your component
  // Set up mutation for submitting form data
  const mutation = useMutation({
    mutationKey: ['assignCourse'],
    mutationFn: async (formData) => {
      const response = await fetch(`${config.apiBaseUrl}/admin/course`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const jsonResponse = await response.json();
      return jsonResponse;
    },

    onError: (error) => {
      toast.error('Failed to assign course');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Course assigned successfully');
      reset(); // Reset the form after successful submission

      queryClient.invalidateQueries({ queryKey: ['assignedCourses'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,
    onSuccess: () => {
      toast.success('Course unassigned successfully');
      queryClient.invalidateQueries({ queryKey: ['assignedCourses'] });
    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : 'Failed to delete task');
    },
  });

  // Handle form submission
  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      deleteMutation.mutate(id)
    } else {
      toast('Course not deleted');
    }
  };



  const columns = [
    {
      title: 'Course Name',
      dataIndex: 'courseName',
      onCell: (record, rowIndex) => ({
        rowSpan: record.rowSpan,
      }),
    },
    {
      title: 'Name',
      dataIndex: ['trainee', 'fullName'],
      key: '_id',
      render: (_, record) => record.trainee?.fullName || 'N/A',
    },
    {
      title: "Joining Date",
      dataIndex: "enrollDate",
      sorter: (a, b) => new Date(a.enrollDate) - new Date(b.enrollDate),
    },
    {
      title: "Course Status",
      dataIndex: "courseStatus",
      sorter: (a, b) => a.courseStatus.length - b.courseStatus.length,
      render: (text, record) => (
        <div>
          {text === "Completed" && (
            <span className="custom-badge status-green">
              {text}
            </span>
          )}
          {text === "Assigned" && (
            <span className="custom-badge status-blue">
              {text}
            </span>
          )}
          {text === "In Progress" && (
            <span className="custom-badge status-orange">
              {text}
            </span>
          )}
          {text === "dropout" && (
            <span className="custom-badge status-red">
              {text}
            </span>
          )}
        </div>
      )
    },
    {
      title: "Completed Docs",
      dataIndex: "progressSummary",
      render: (_, record) =>
        `${record.progressSummary?.completedItems || 0}/${record.progressSummary?.totalItems || 0}`,
    },
    {
      title: "Progress",
      dataIndex: "progressSummary",
      render: (_, record) => `${record.progressSummary?.progress || 0}%`,
    },
    {
      title: "",
      dataIndex: "FIELD8",
      render: (text, record) => (
        <div className="text-end">
          <div className="dropdown dropdown-action">
            <Link
              to="#"
              className="action-icon dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fas fa-ellipsis-v" />
            </Link>
            <div className="dropdown-menu dropdown-menu-end">
              <Link className="dropdown-item" to={`/editintern/${record._id}`}>
                <i className="far fa-edit me-2" />
                Edit
              </Link>
              <button
                className="dropdown-item"
                onClick={() => handleDelete(record._id)}
              >
                <i className="fa fa-trash-alt m-r-5"></i> Delete
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div>
      <Header />
      <Sidebar id='menu-item2' id1='menu-items2' activeClassName='intern-course' />
      <>
        <div className="page-wrapper">
          <div className="content">
            {/* Page Header */}
            <div className="page-header">
              <div className="row">
                <div className="col-sm-12">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="#">Intern </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <i className="feather-chevron-right">
                        <FeatherIcon icon="chevron-right" />
                      </i>
                    </li>
                    <li className="breadcrumb-item active">Assign Course To Intern</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* /Page Header */}
            <div className="row">
              <div className="col-sm-12">
                <div className="card">
                  <div className="card-body">
                    <form onSubmit={handleSubmit(onSubmit)}>
                      <div className="row">
                        <div className="col-12">
                          <div className="form-heading">
                            <h4>Assign Courses</h4>
                          </div>
                        </div>

                        {/* Assigned To */}
                        <div className="col-12 col-md-6 col-xl-4">
                          <div className="form-group local-forms">
                            <label>Trainees<span className="login-danger">*</span></label>
                            <select
                              className="form-control"
                              {...register("traineeId", { required: "Trainee is required" })}
                            >
                              <option value="">Select Trainee</option>
                              {/* Map through users and create an option for each */}
                              {traineeData?.trainees?.map((trainee) => (
                                <option key={trainee._id} value={trainee._id}>
                                  {trainee.fullName}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Assigned By */}
                        <div className="col-12 col-md-6 col-xl-4">
                          <div className="form-group local-forms">
                            <label>Courses  <span className="login-danger">*</span></label>
                            <select
                              className="form-control"
                              {...register("courseId", { required: "Course is required" })}
                            >
                              <option value="">Select Course</option>
                              {/* Map through users and create an option for each */}
                              {courseData?.courses?.map((course) => (
                                <option key={course._id} value={course._id}>
                                  {course.course_name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Submit Button */}
                        <div className="col-12">
                          <div className="trainer-submit text-end">
                            <button
                              type="submit"
                              className="btn btn-primary submit-form me-2"
                              disabled={mutation.isLoading}
                            >
                              {mutation.isLoading ? "Submitting..." : "Submit"}
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary cancel-form"
                              onClick={() => reset()}
                            >
                              Cancel
                            </button>
                          </div>
                          {mutation.isError && (
                            <p className="text-danger mt-3">
                              {mutation.error.message}
                            </p>
                          )}
                          {mutation.isSuccess && (
                            <p className="text-success mt-3">
                              Trainee added successfully!
                            </p>
                          )}
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
            <div className="table-responsive doctor-list">
              {assignedCourseData?.assignments?.length > 0 ? (
                <Table
                  bordered
                  pagination={false}
                  columns={columns}
                  rowKey={(record) => record._id}
                  dataSource={tableData}
                />
              ) : (
                <p className="text-center text-muted my-4 mb-0">No courses assigned yet.</p>
              )}
            </div>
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
                          <span className="message-author"> Tarah Shropshire </span>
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
                          <span className="message-author"> Catherine Manseau </span>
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
                          <span className="message-author"> Domenic Houston </span>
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
                          <span className="message-author"> Buster Wigton </span>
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
                          <span className="message-author"> Rolland Webber </span>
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
                          <span className="message-author">Tarah Shropshire</span>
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

      </>

    </div >
  )
}

export default InternCourse;
