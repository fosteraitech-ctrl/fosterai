import React from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import FeatherIcon from "feather-icons-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import Header from "../Header";
import Sidebar from "../Sidebar";
import config from "../../services/apiConfig";

const getStoredTraineeId = () => {
  const userInfo = localStorage.getItem("userInfo");
  if (userInfo) {
    try {
      const parsed = JSON.parse(userInfo);
      return parsed?._id || parsed?.trainee?._id || parsed?.user?._id || null;
    } catch (error) {
      console.error("Failed to read userInfo from localStorage", error);
    }
  }

  return localStorage.getItem("traineeId") || localStorage.getItem("studentTraineeId") || null;
};

const progressTone = (value) => {
  if (value >= 100) return "success";
  if (value >= 50) return "info";
  return "warning";
};

const CourseTracker = () => {
  const queryClient = useQueryClient();
  const traineeId = getStoredTraineeId();

  const fetchTracker = async () => {
    const response = await fetch(`${config.apiBaseUrl}/course-tracker/${traineeId}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch course tracker");
    }

    return data;
  };

  const { data, isLoading, error } = useQuery({
    queryKey: ["course-tracker", traineeId],
    queryFn: fetchTracker,
    enabled: !!traineeId,
  });

  const toggleMutation = useMutation({
    mutationFn: async ({ courseId, itemId, completed }) => {
      const response = await fetch(`${config.apiBaseUrl}/course-tracker/${traineeId}/${courseId}/${itemId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Failed to update progress");
      }

      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["course-tracker", traineeId] });
      queryClient.invalidateQueries({ queryKey: ["assignedCourses"] });
      toast.success("Progress updated");
    },
    onError: (mutationError) => {
      toast.error(mutationError.message || "Failed to update progress");
    },
  });

  if (!traineeId) {
    return (
      <>
        <Header />
        <Sidebar activeClassName="course-tracker" />
        <div className="page-wrapper">
          <div className="content">
            <div className="alert alert-warning mb-0">Student session not found. Please log in again.</div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <Sidebar id="menu-item4" id1="menu-items4" activeClassName="course-tracker" />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Course Tracker</li>
                </ul>
              </div>
            </div>
          </div>

          {isLoading ? (
            <div className="card">
              <div className="card-body">Loading course tracker...</div>
            </div>
          ) : error ? (
            <div className="card">
              <div className="card-body text-danger">{error.message}</div>
            </div>
          ) : !data?.courses?.length ? (
            <div className="card">
              <div className="card-body">
                No course is assigned yet. Once admin assigns a course and uploads study documents, it will appear here.
              </div>
            </div>
          ) : (
            <div className="row">
              {data.courses.map((course) => (
                <div className="col-12 mb-4" key={course.assignmentId}>
                  <div className="card">
                    <div className="card-body">
                      <div className="d-flex flex-wrap justify-content-between align-items-start gap-3 mb-3">
                        <div>
                          <h4 className="mb-1">{course.courseName}</h4>
                          <p className="text-muted mb-2">{course.courseDescription || "Course content uploaded by admin will appear below."}</p>
                          <div className="d-flex flex-wrap gap-3">
                            <span className="badge bg-light text-dark">
                              {course.completedItems}/{course.totalItems} completed
                            </span>
                            <span className={`badge bg-${progressTone(course.progress)}`}>
                              {course.progress}% progress
                            </span>
                            <span className="badge bg-secondary">{course.courseStatus}</span>
                          </div>
                        </div>
                        <div style={{ minWidth: "220px" }}>
                          <div className="progress progress-md">
                            <div
                              className={`progress-bar bg-${progressTone(course.progress)}`}
                              role="progressbar"
                              style={{ width: `${course.progress}%` }}
                              aria-valuenow={course.progress}
                              aria-valuemin="0"
                              aria-valuemax="100"
                            />
                          </div>
                        </div>
                      </div>

                      {course.contentItems?.length ? (
                        <div className="table-responsive">
                          <table className="table mb-0">
                            <thead>
                              <tr>
                                <th style={{ width: "80px" }}>Done</th>
                                <th>Module</th>
                                <th style={{ width: "220px" }}>Document</th>
                              </tr>
                            </thead>
                            <tbody>
                              {course.contentItems.map((item) => (
                                <tr key={item.id}>
                                  <td>
                                    <input
                                      type="checkbox"
                                      checked={item.completed}
                                      onChange={(event) =>
                                        toggleMutation.mutate({
                                          courseId: course.courseId,
                                          itemId: item.id,
                                          completed: event.target.checked,
                                        })
                                      }
                                      disabled={toggleMutation.isPending}
                                    />
                                  </td>
                                  <td>
                                    <div className="fw-semibold">{item.weekLabel}</div>
                                    <div>{item.title}</div>
                                  </td>
                                  <td>
                                    {item.documentUrl ? (
                                      <a
                                        href={`${config.serverBaseUrl}${item.documentUrl}`}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn btn-sm btn-outline-primary"
                                      >
                                        <FeatherIcon icon="file-text" size={14} className="me-1" />
                                        Open PDF
                                      </a>
                                    ) : (
                                      <span className="text-muted">No file attached</span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <div className="alert alert-info mb-0">
                          Admin has not uploaded any learning documents for this course yet.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CourseTracker;
