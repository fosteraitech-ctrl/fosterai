import React from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import FeatherIcon from "feather-icons-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'sonner';
import config from '../../services/apiConfig';


const AddTrainer = () => {
  // Initialize useForm hook
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // Set up mutation for submitting form data
  const mutation = useMutation({
    mutationKey: ['addTrainer'],
    mutationFn: async (formData) => {
      console.log('Form Data Sent to API:', formData);
      const response = await fetch(`${config.apiBaseUrl}/trainer`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData?.message || "Failed to add team member");
      }

      const jsonResponse = await response.json();
      console.log('API Response Data:', jsonResponse);
      return jsonResponse;
    },

    onError: (error) => {
      toast.error(error?.message || 'Failed to add team member');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Team member added successfully');
      console.log("Team member added successfully");
      reset(); // Reset the form after successful submission
    },
  });

  // Handle form submission
  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("trainer_name", data.trainer_name);
    formData.append("trainer_description", data.trainer_description);
    formData.append("trainer_email", data.trainer_email);
    if (data.trainer_phone_number) {
      formData.append("trainer_phone_number", data.trainer_phone_number);
    }
    formData.append("trainer_linkedin_url", data.trainer_linkedin_url);
    formData.append("trainer_instagram_url", data.trainer_instagram_url);
    formData.append("trainer_expertise", data.trainer_expertise);
    formData.append("trainer_experience", data.trainer_experience);
    if (data.trainer_image[0]) {
      formData.append("trainer_image", data.trainer_image[0]);
    }

    mutation.mutate(formData);
  };

  return (
    <div>
      <Header />
      <Sidebar id="menu-item3" id1="menu-items3" activeClassName="add-staff" />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Team Members</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Add Team Member</li>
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
                          <h4>Team Member Details</h4>
                        </div>
                      </div>

                      {/* Trainer Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Trainer Name <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register("trainer_name", { required: "Trainer name is required." })}
                          />
                          {errors.trainer_name && (
                            <p className="text-danger">{errors.trainer_name.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Trainer Email */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Trainer Email <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="email"
                            {...register("trainer_email", { required: "Email is required." })}
                          />
                          {errors.trainer_email && (
                            <p className="text-danger">{errors.trainer_email.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Trainer Phone Number */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Trainer Phone Number</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register("trainer_phone_number")}
                          />
                        </div>
                      </div>

                      {/* Trainer Image */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Trainer Image<span className="login-danger">*</span></label>
                          <div className="settings-btn upload-files-avator">
                            <input
                              type="file"
                              accept="image/*"
                              {...register("trainer_image", { required: true })}
                              className="hide-input"
                            />
                            <label htmlFor="trainer_image" className="upload">
                              Choose File
                            </label>
                          </div>
                          {errors.trainer_image && (
                            <p className="text-danger">Trainer image is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Trainer Description */}
                      <div className="col-12">
                        <div className="form-group local-forms">
                          <label>Trainer Description <span className="login-danger">*</span></label>
                          <textarea
                            className="form-control"
                            rows={3}
                            {...register("trainer_description", { required: "Description is required." })}
                          />
                          {errors.trainer_description && (
                            <p className="text-danger">{errors.trainer_description.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Trainer Expertise */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Trainer Expertise <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="text"
                            {...register("trainer_expertise", { required: "Expertise is required." })}
                          />
                          {errors.trainer_expertise && (
                            <p className="text-danger">{errors.trainer_expertise.message}</p>
                          )}
                        </div>
                      </div>

                      {/* Trainer Experience */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Trainer Experience (Years) <span className="login-danger">*</span></label>
                          <input
                            className="form-control"
                            type="number"
                            {...register("trainer_experience", { required: "Experience is required." })}
                          />
                          {errors.trainer_experience && (
                            <p className="text-danger">{errors.trainer_experience.message}</p>
                          )}
                        </div>
                      </div>

                      {/* LinkedIn URL */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>LinkedIn URL</label>
                          <input
                            className="form-control"
                            type="url"
                            {...register("trainer_linkedin_url")}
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
                            {...register("trainer_instagram_url")}
                          />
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
                            Trainer added successfully!
                          </p>
                        )}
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

export default AddTrainer;
