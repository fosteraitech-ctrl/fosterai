import React, { useEffect } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { DatePicker } from "antd";
import moment from 'moment';
import FeatherIcon from "feather-icons-react";
import { Link, useParams } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { useMutation, useQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import config from '../../services/apiConfig';

const INTERN_PHOTO_INPUT_ID = "intern_photo";

const AddIntern = () => {
  const { control, handleSubmit, register, reset } = useForm();
  const { id } = useParams();

  const { data: traineeData } = useQuery({
    queryKey: ['trainee', id],
    queryFn: () => fetch(`${config.apiBaseUrl}/trainee/${id}`).then(res => res.json()),
    enabled: !!id // Only run this query if `id` exists
  });

  useEffect(() => {
    if (traineeData?.trainee) {
      const trainee = traineeData.trainee;
      // Pre-fill the form with existing trainee data if editing
      reset({
        ...trainee,
        dateOfBirth: trainee.dateOfBirth ? moment(trainee.dateOfBirth) : null,
        StartDate: trainee.StartDate ? moment(trainee.StartDate) : null,
        EndDate: trainee.EndDate ? moment(trainee.EndDate) : null,
        coursesInterested: Array.isArray(trainee.coursesInterested) ? trainee.coursesInterested.join(", ") : "",
      });
    }
  }, [traineeData, reset]);

  // Mutation for adding a new trainee
  const addMutation = useMutation({
    mutationKey: 'addTrainee',
    mutationFn: async (formData) => {
      const data = new FormData();

      Object.keys(formData).forEach(key => {
        if (key === 'photo' && formData[key][0]) {
          data.append(key, formData[key][0]);
        } else if (key === 'StartDate' || key === 'EndDate' || key === 'dateOfBirth') {
          data.append(key, new Date(formData[key]).toISOString());
        } else if (key === 'coursesInterested') {
          formData[key].split(',').forEach(course => data.append(key, course.trim()));
        } else {
          data.append(key, formData[key]);
        }
      });

      const response = await fetch(`${config.apiBaseUrl}/admin/add`, {
        method: 'POST',
        body: data,
      });

      if (!response.ok) {
        throw new Error('Failed to create intern record');
      }

      return response.json();
    },

    onSuccess: () => {
      toast.success('Intern Added by Admin successfully');
      reset();
      // navigate('/trainees');  // Use `navigate` to redirect
    },
    onError: (error) => {
      if (error instanceof Error) {
        toast.error(`Error: ${error.message}`);
      } else {
        toast.error('Unexpected error occurred');
      }

    }
  });

  const onSubmit = (data) => {
    addMutation.mutate(data);
  };

  return (
    <div>
      <Header />
      <Sidebar id="menu-item2" id1="menu-items2" activeClassName="add-patient" />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Intern</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">{id ? 'Edit' : 'Add'} Intern</li>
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
                          <h4>Intern Details</h4>
                        </div>
                      </div>

                      {/* Full Name */}
                      <div className="col-12 col-md-6 col-xl-12">
                        <div className="form-group local-forms">
                          <label>Full Name <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('fullName', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Date of Birth */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Date of Birth <span className="login-danger">*</span></label>
                          <Controller
                            name="dateOfBirth"
                            control={control}
                            render={({ field }) => (
                              <DatePicker
                                className="form-control datetimepicker"
                                format="YYYY-MM-DD"              // Date only
                                picker="date"                    // Restrict to date only
                                onChange={(date, dateString) => field.onChange(dateString)} // Send string to form
                                value={field.value ? moment(field.value, "YYYY-MM-DD") : null}
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* Gender */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Gender <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('gender', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Email Address */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Email Address <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="email"
                            {...register('emailAddress', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Phone Number */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Phone Number <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('phoneNumber', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Address */}
                      <div className="col-12 col-md-6 col-xl-12">
                        <div className="form-group local-forms">
                          <label>Address <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('address', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Education Level */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Education Level <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('educationLevel', { required: true })}
                          />
                        </div>
                      </div>

                      {/* College Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>College Name <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('collageName', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Courses Interested */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Courses Interested <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            placeholder="Enter courses separated by commas"
                            {...register('coursesInterested', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Certificate Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Certificate Number <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('CertificateNumber', { required: false })}
                          />
                        </div>
                      </div>

                      {/* Father Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Father Name <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('FatherName', { required: false })}
                          />
                        </div>
                      </div>

                      {/* Interns Technology */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Interns Technology <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('InternsTechnology', { required: false })}
                          />
                        </div>
                      </div>

                      {/* Start Date */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Start Date <span className="login-danger">*</span></label>
                          <Controller
                            name="StartDate"
                            control={control}
                            render={({ field }) => (
                              <DatePicker
                                className="form-control datetimepicker"
                                onChange={(date) => field.onChange(date)}
                                value={field.value ? moment(field.value) : null}
                              />
                            )}
                          />
                        </div>
                      </div>

                      {/* End Date */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>End Date <span className="login-danger">*</span></label>
                          <Controller
                            name="EndDate"
                            control={control}
                            render={({ field }) => (
                              <DatePicker
                                className="form-control datetimepicker"
                                onChange={(date) => field.onChange(date)}
                                value={field.value ? moment(field.value) : null}
                              />
                            )}
                          />
                        </div>
                      </div>
                      {/* LinkedIn URL */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>LinkedIn URL</label>
                          <input
                            className="form-control"
                            type="url"
                            {...register("trainee_linkedin_url")}
                          />
                        </div>
                      </div>

                      {/* Instagram URL */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Instagram URL</label>
                          <input
                            className="form-control"
                            type="url"
                            {...register("trainee_instagram_url")}
                          />
                        </div>
                      </div>
                      {/* Photo */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Photo <span className="login-danger">*</span></label>
                          <div className="settings-btn upload-files-avator">
                            <input
                              id={INTERN_PHOTO_INPUT_ID}
                              type="file"
                              accept="image/*"
                              className="hide-input"
                              {...register('photo')}
                            />
                            <label htmlFor={INTERN_PHOTO_INPUT_ID} className="upload">
                              Choose File
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Submit Button */}
                      <div className="col-12">
                        <div className="doctor-submit text-end">
                          <button type="submit" className="btn btn-primary submit-form me-2">
                            {id ? 'Update' : 'Submit'}
                          </button>
                          <button type="reset" className="btn btn-primary cancel-form">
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

export default AddIntern;
