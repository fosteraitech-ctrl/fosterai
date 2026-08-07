/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import Header from '../Header';
import Sidebar from '../Sidebar';
import FeatherIcon from 'feather-icons-react';
import { Link } from 'react-router-dom';
import { useForm } from "react-hook-form";
import { toast } from 'sonner';
import config from '../../services/apiConfig';
import { useMutation, useQuery } from '@tanstack/react-query';
import { fetchTrainees, fetchTrainers } from "../../services/Api";


const AddDepartment = () => {
  const { data: traineeData } = useQuery({
    queryKey: ['trainees'],
    queryFn: fetchTrainees,
  });

  const { data: trainerData } = useQuery({
    queryKey: ['trainers'],
    queryFn: fetchTrainers,
  });

  // Initialize useForm hook
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  // Set up mutation for submitting form data
  const mutation = useMutation({
    mutationKey: ['createTask'],
    mutationFn: async (formData) => {
      console.log('Form Data Sent to API:', formData);
      const response = await fetch(`${config.apiBaseUrl}/tasks`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to add task");
      }

      const jsonResponse = await response.json();
      console.log('API Response Data:', jsonResponse);
      return jsonResponse;
    },

    onError: (error) => {
      if (error instanceof Error) {
        toast.error(`Error: ${error.message}`);
      } else {
        toast.error('Unexpected error occurred');
      }

    },
    onSuccess: () => {
      toast.success('Task Added successfully');
      console.log("Task added successfully");
      reset(); // Reset the form after successful submission
    },
  });

  // Handle form submission
  const onSubmit = (data) => {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description);
    formData.append("assignedTo", data.assignedTo);
    formData.append("assignedBy", data.assignedBy);
    formData.append("dueDate", data.dueDate);
    console.log('Form Data:', data);

    mutation.mutate(data);
  };

  return (
    <div>
      <Header />
      <Sidebar id='menu-item6' id1='menu-items6' activeClassName='add-department' />
      <>
        <div className="page-wrapper">
          <div className="content">
            {/* Page Header */}
            <div className="page-header">
              <div className="row">
                <div className="col-sm-12">
                  <ul className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="#">Department </Link>
                    </li>
                    <li className="breadcrumb-item">
                      <i className="feather-chevron-right">
                        <FeatherIcon icon="chevron-right" />
                      </i>
                    </li>
                    <li className="breadcrumb-item active">Add Department</li>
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
                            <h4>Trainer Details</h4>
                          </div>
                        </div>

                        {/* Title */}
                        <div className="col-12 col-md-6 col-xl-12">
                          <div className="form-group local-forms">
                            <label>Title <span className="login-danger">*</span></label>
                            <input
                              className="form-control"
                              type="text"
                              {...register("title")}
                            />
                            {errors.title && (
                              <p className="text-danger">{errors.title.message}</p>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <div className="col-12">
                          <div className="form-group local-forms">
                            <label>Description <span className="login-danger">*</span></label>
                            <textarea
                              className="form-control"
                              type="text"
                              rows={4}
                              {...register("description")}
                            />
                            {errors.description && (
                              <p className="text-danger">{errors.description.message}</p>
                            )}
                          </div>
                        </div>

                        {/* Assigned To */}
                        <div className="col-12 col-md-6 col-xl-4">
                          <div className="form-group local-forms">
                            <label>Assigned To  <span className="login-danger">*</span></label>
                            <select
                              className="form-control"
                              {...register("assignedTo")}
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
                            <label>Assigned By  <span className="login-danger">*</span></label>
                            <select
                              className="form-control"
                              {...register("assignedBy")}
                            >
                              <option value="">Select Trainer</option>
                              {/* Map through users and create an option for each */}
                              {trainerData?.trainers?.map((trainer) => (
                                <option key={trainer._id} value={trainer._id}>
                                  {trainer.trainer_name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        {/* Due Date */}

                        <div className="col-12 col-md-6 col-xl-4">
                          <div className="form-group local-forms">
                            <label>Due Date</label>
                            <input
                              className="form-control"
                              type="date"
                              {...register("dueDate")}
                            />
                            {errors.dueDate && (
                              <p className="text-danger">Due Date is required.</p>
                            )}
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
          <div className="notification-box">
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
          </div>
        </div>

      </>

    </div>
  )
}

export default AddDepartment;
