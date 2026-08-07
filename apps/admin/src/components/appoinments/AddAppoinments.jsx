import React from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import FeatherIcon from "feather-icons-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'sonner';
import config from '../../services/apiConfig';

const AddAppointments = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm(); // Destructure `reset`

  const mutation = useMutation({
    mutationKey: ['addCourse'],
    mutationFn: async (formData) => {
      console.log('Form Data Sent to API:', formData);
      const response = await fetch(`${config.apiBaseUrl}/course`, {
        method: "POST",
        body: formData,
      });

      console.log('API Response Status:', response.status);
      if (!response.ok) {
        throw new Error("Failed to add course");
      }

      const jsonResponse = await response.json();
      console.log('API Response Data:', jsonResponse);
      return jsonResponse;
    },
    onError: (error) => {
      toast.error('Failed to add course');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Course Added successfully');
      console.log("Course added successfully");

      // Reset the form fields after successful submission
      reset(); // Reset the form to its initial state
    },
  });

  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("course_name", data.course_name);
    formData.append("course_description", data.course_description);
    formData.append("course_duration", data.course_duration);
    formData.append("course_price", data.course_price);
    formData.append("course_start_date", data.course_start_date);
    formData.append("course_status", data.course_status);
    if (data.course_image[0]) {
      formData.append("course_image", data.course_image[0]);
    }
    mutation.mutate(formData);
  };

  return (
    <div>
      <Header />
      <Sidebar
        id="menu-item4"
        id1="menu-items4"
        activeClassName="add-appoinment"
      />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Courses</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Add Courses</li>
                </ul>
              </div>
            </div>
          </div>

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


                      {/* Course Status */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Status</label>
                          <select
                            className="form-control"
                            {...register("course_status", { required: true })}
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                          </select>
                          {errors.course_status && (
                            <p className="text-danger">Status is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Image */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Course Image<span className="login-danger">*</span></label>
                          <div className="settings-btn upload-files-avator">
                            <input
                              type="file"
                              accept="image/png, image/jpeg, image/jpg"
                              {...register("course_image", { required: true })}
                              className="hide-input"
                            />
                            <label htmlFor="course_image" className="upload">
                              Choose File
                            </label>
                          </div>
                          {errors.course_image && (
                            <p className="text-danger">Image is required.</p>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="doctor-submit text-end">
                          <button
                            type="submit"
                            className="btn btn-primary submit-form me-2"
                            disabled={mutation.isLoading}
                          >
                            {mutation.isLoading ? "Submitting..." : "Submit"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-primary cancel-form"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddAppointments;
