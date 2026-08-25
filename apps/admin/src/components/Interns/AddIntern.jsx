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
const PROFILE_OPTIONS = ['AWS', 'DATA ANALYTICS', 'AI/ML', 'MERN STACK', 'WEB DEVELOPMENT', 'Quality Assurance', 'Django'];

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
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Full Name <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('fullName', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Project Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Project Name</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('projectName')}
                          />
                        </div>
                      </div>

                      {/* Profile Selected */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Profile Selected</label>
                          <select className="form-control" {...register('InternsTechnology')}>
                            <option value="">Select profile</option>
                            {PROFILE_OPTIONS.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Father's Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Father's Name</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('FatherName')}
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
                                format="YYYY-MM-DD"
                                picker="date"
                                onChange={(date, dateString) => field.onChange(dateString)}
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
                          <select className="form-control" {...register('gender', { required: true })}>
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        </div>
                      </div>

                      {/* Email ID */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Email ID <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="email"
                            {...register('emailAddress', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Mobile Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Mobile Number <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('phoneNumber', { required: true })}
                          />
                        </div>
                      </div>

                      {/* Permanent Address */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Permanent Address <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('address', { required: true })}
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

                      {/* Roll/Enrollment Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Roll/Enrollment Number</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('rollNumber')}
                          />
                        </div>
                      </div>

                      {/* Course/Branch */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Course/Branch</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('courseBranch')}
                          />
                        </div>
                      </div>

                      {/* Semester and Year */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Semester and Year</label>
                          <input
                            className="form-control"
                            type="text"
                            placeholder="e.g. 6th Semester, 2026"
                            {...register('semesterYear')}
                          />
                        </div>
                      </div>

                      {/* Start Date */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Start Date</label>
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
                          <label>End Date</label>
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

                      {/* IOL Reference Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>IOL Reference Number</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('iolReferenceNumber')}
                          />
                        </div>
                      </div>

                      {/* ICL Reference Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>ICL Reference Number</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('iclReferenceNumber')}
                          />
                        </div>
                      </div>

                      {/* Aadhar Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Aadhar Number</label>
                          <input
                            className="form-control"
                            type="text"
                            maxLength={12}
                            {...register('aadharNumber')}
                          />
                        </div>
                      </div>

                      {/* Company Name Currently Working */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Company Name (Currently Working)</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register('companyName')}
                          />
                        </div>
                      </div>

                      {/* Recent Photo */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Recent Photo <span className="login-danger">*</span></label>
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
