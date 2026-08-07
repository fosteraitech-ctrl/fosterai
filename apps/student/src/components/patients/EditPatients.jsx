/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { Button, TextField, CircularProgress } from '@mui/material';
import Header from "../Header";
import Sidebar from "../Sidebar";
// import { favicon } from "../imagepath";
import FeatherIcon from "feather-icons-react";
import { Link } from "react-router-dom";
import { toast } from 'sonner';

const EditPatients = () => {
  const { id } = useParams();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) {
      console.error("ID is undefined. Cannot fetch trainee data.");
      toast.error("ID is undefined. Cannot fetch trainee data.");
      return;
    }

    // Fetch trainee data by ID
    const fetchTraineeData = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/trainee/${id}`);
        const data = await response.json();
        console.log('Fetched trainee data:', data);

        if (!response.ok) {
          throw new Error(data.message || 'Error fetching trainee by ID');
        }

        // Format StartDate and EndDate to dd/mm/yyyy
        // const formatDate = (dateString) => {
        //   const options = { day: '2-digit', month: '2-digit', year: 'numeric' };
        //   return new Intl.DateTimeFormat('en-GB', options).format(new Date(dateString));
        // };

        // if (data.trainee.StartDate) {
        //   const datee = new Date(data.trainee.StartDate).toLocaleDateString()
        //   console.log(datee);

        //   data.trainee.StartDate = datee
        // }
        // if (data.trainee.EndDate) {
        //   data.trainee.EndDate = data.trainee.EndDate);
        // }

        // Set form fields with the fetched data
        Object.keys(data.trainee).forEach((key) => {
          setValue(key, data.trainee[key]);
        });

        setLoading(false);
      } catch (error) {
        console.error('Failed to load trainee data:', error);
        toast.error('Failed to load trainee data');
      }
    };

    fetchTraineeData();
  }, [id, setValue]);

  const onSubmit = async (formData) => {
    try {
      const data = new FormData();

      Object.keys(formData).forEach(key => {
        if (key === 'photo') {
          data.append(key, formData[key][0]);
        } else {
          data.append(key, formData[key]);
        }


      });

      const response = await fetch(`http://localhost:8080/api/trainee/${id}`, {
        method: 'PUT',
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Server Error Response:', errorData);
        throw new Error(errorData.message || 'Failed to update trainee');
      }

      
      toast.success('Trainee updated successfully!');
      navigate('/internslist');
    } catch (error) {
      if (error instanceof Error) {
        toast.error(`${error.message}`);
      } else {
        toast.error('Unexpected error occurred');
      }

    }
  };

  if (loading) {
    return <div className="loader"><CircularProgress /></div>;
  }

  return (
    <div>
      <Header />
      <Sidebar id="menu-item2" id1="menu-items2" activeClassName="edit-patient" />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Patients</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Edit Patient</li>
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
                          <h4>Patients Details</h4>
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>
                            Full Name
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('fullName', { required: 'Full Name is required' })}
                            error={!!errors.fullName}
                            helperText={errors.fullName?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>
                            Date of Birth
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            InputLabelProps={{ shrink: true }}
                            {...register('dateOfBirth', { required: 'Date of Birth is required' })}
                            error={!!errors.dateOfBirth}
                            helperText={errors.dateOfBirth?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>
                            Gender
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('gender', { required: 'Gender is required' })}
                            error={!!errors.gender}
                            helperText={errors.gender?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>
                            Email Address
                          </label>
                          <TextField
                            type="email"
                            className="form-control"
                            {...register('emailAddress', { required: 'Email is required' })}
                            error={!!errors.emailAddress}
                            helperText={errors.emailAddress?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>
                            Phone Number
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('phoneNumber', { required: 'Phone Number is required' })}
                            error={!!errors.phoneNumber}
                            helperText={errors.phoneNumber?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="form-group local-forms">
                          <label>
                            Address
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('address', { required: 'Address is required' })}
                            error={!!errors.address}
                            helperText={errors.address?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>
                            Education Level
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('educationLevel', { required: 'Education Level is required' })}
                            error={!!errors.educationLevel}
                            helperText={errors.educationLevel?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>
                            College Name
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('collageName', { required: 'College Name is required' })}
                            error={!!errors.collageName}
                            helperText={errors.collageName?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>
                            Courses Interested
                          </label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('coursesInterested', { required: 'Courses Interested is required' })}
                            error={!!errors.coursesInterested}
                            helperText={errors.coursesInterested?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Certificate Number<span className="login-danger">*</span></label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('CertificateNumber')}
                            error={!!errors.CertificateNumber}
                            helperText={errors.CertificateNumber?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Start Date<span className="login-danger">*</span></label>
                          <TextField
                            type="date"
                            className="form-control"
                            InputLabelProps={{ shrink: true }}
                            {...register('StartDate')}
                            error={!!errors.StartDate}
                            helperText={errors.StartDate?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>End Date<span className="login-danger">*</span></label>
                          <TextField
                            type="date"
                            className="form-control"
                            InputLabelProps={{ shrink: true }}
                            {...register('EndDate')}
                            error={!!errors.EndDate}
                            helperText={errors.EndDate?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Father Name<span className="login-danger">*</span></label>
                          <TextField
                            type="text"
                            className="form-control"
                            {...register('FatherName')}
                            error={!!errors.FatherName}
                            helperText={errors.FatherName?.message}
                          />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Interns Technology<span className="login-danger">*</span></label>
                          <input
                            type="text"
                            className="form-control"
                            {...register('InternsTechnology')}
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

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Photo<span className="login-danger">*</span></label>
                          <div className="settings-btn upload-files-avator">
                            <input
                              type="file"
                              accept="image/png, image/jpeg, image/jpg"
                              className="hide-input"
                              {...register('photo')}
                              
                            />
                            <label htmlFor="file" className="upload">
                              Choose File
                            </label>
                          </div>
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="doctor-submit text-end">
                          <button type="submit" className="btn btn-primary submit-form me-2" disabled={loading}>
                            {loading ? <CircularProgress size={24} /> : 'Update Trainee'}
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

export default EditPatients;
