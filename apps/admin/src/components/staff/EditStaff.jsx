/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import { DatePicker } from "antd";
import { favicon, imagesend } from "../imagepath";
import FeatherIcon from "feather-icons-react";
import Select from "react-select";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { Button, TextField, CircularProgress } from '@mui/material';
// import { favicon } from "../imagepath";
import { Link } from "react-router-dom";
import { toast } from 'sonner';
import config from '../../services/apiConfig';

const EditStaff = () => {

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
        const response = await fetch(`${config.apiBaseUrl}/trainer/${id}`);
        const data = await response.json();
        console.log('Fetched Trainer Data:', data);
        if (!response.ok) {
          throw new Error(data.message || 'Error fetching trainer by ID');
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
        Object.keys(data.trainer).forEach((key) => {
          setValue(key, data.trainer[key]);
        });

        setLoading(false);
      } catch (error) {
        console.error('Failed to load trainer data:', error);
        toast.error('Failed to load trainer data');
      }
    };

    fetchTraineeData();
  }, [id, setValue]);

  const onSubmit = async (formData) => {
    try {
      const data = new FormData();

      Object.keys(formData).forEach(key => {
        if (key === 'trainer_image') {
          data.append(key, formData[key][0]);
        } else {
          data.append(key, formData[key]);
        }
      });

      const response = await fetch(`${config.apiBaseUrl}/trainer/${id}`, {
        method: 'PUT',
        body: data,
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Server Error Response:', errorData);
        throw new Error(errorData.message || 'Failed to update trainer');
      }

      console.log('Trainer updated successfully');
      toast.success('Trainer updated successfully!');
      navigate('/trainerlist');
    } catch (error) {
      console.error('Failed to update trainer:', error);
      toast.error('Failed to update trainer');
    }
  };

  if (loading) {
    return <div className="loader"><CircularProgress /></div>;
  }

  return (
    <>
      <div className="main-wrapper">
        <Header />
        <Sidebar id="menu-item3" id1="menu-items3" activeClassName="add-staff" />
        <>
          <div className="page-wrapper">
            <div className="content">
              {/* Page Header */}
              <div className="page-header">
                <div className="row">
                  <div className="col-sm-12">
                    <ul className="breadcrumb">
                      <li className="breadcrumb-item">
                        <Link to="#">Staffs </Link>
                      </li>
                      <li className="breadcrumb-item">
                        <i className="feather-chevron-right">
                          <FeatherIcon icon="chevron-right" />
                        </i>
                      </li>
                      <li className="breadcrumb-item active">Edit Staffs</li>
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

                          {/* Trainer Name */}

                          <div className="col-12 col-md-6 col-xl-4">
                            <div className="form-group local-forms">
                              <label>
                                Full Name
                              </label>
                              <TextField
                                type="text"
                                className="form-control"
                                {...register("trainer_name", { required: "Trainer name is required." })}
                                error={!!errors.trainer_name}
                                helperText={errors.trainer_name?.message}
                              />
                            </div>
                          </div>

                          {/* Trainer Email */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Trainer Email <span className="login-danger">*</span></label>
                              <TextField
                                className="form-control"
                                type="email"
                                {...register("trainer_email", { required: "Email is required." })}
                              />
                            </div>
                          </div>

                          {/* Trainer Phone Number */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Trainer Phone Number</label>
                              <TextField
                                className="form-control"
                                type="text"
                                {...register("trainer_phone_number")}
                              />
                            </div>
                          </div>

                          {/* Trainer Image */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-top-form">
                              <label className="local-top">Tainer Image<span className="login-danger">*</span></label>
                              <div className="settings-btn upload-files-avator">
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hide-input"
                                  {...register('trainer_image')}
                                />
                                <label htmlFor="file" className="upload">
                                  Choose File
                                </label>
                              </div>
                            </div>
                          </div>


                          {/* Trainer Description */}
                          <div className="col-12">
                            <div className="form-group local-forms">
                              <label>Trainer Description <span className="login-danger">*</span></label>
                              <textarea
                                className="form-control"
                                rows={3}
                                {...register("trainer_description")}
                              />
                            </div>
                          </div>

                          {/* Trainer Expertise */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Trainer Expertise <span className="login-danger">*</span></label>
                              <TextField
                                className="form-control"
                                type="text"
                                {...register("trainer_expertise", { required: "Expertise is required." })}
                              />
                            </div>
                          </div>

                          {/* Trainer Experience */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>Trainer Experience (Years) <span className="login-danger">*</span></label>
                              <TextField
                                className="form-control"
                                type="number"
                                {...register("trainer_experience", { required: "Experience is required." })}
                              />
                            </div>
                          </div>

                          {/* LinkedIn URL */}
                          <div className="col-12 col-md-6 col-xl-6">
                            <div className="form-group local-forms">
                              <label>LinkedIn URL</label>
                              <TextField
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
                              <TextField
                                className="form-control"
                                type="url"
                                {...register("trainer_instagram_url")}
                              />
                            </div>
                          </div>

                          {/* Submit Button */}
                          <div className="col-12">
                            <div className="doctor-submit text-end">
                              <button type="submit" className="btn btn-primary submit-form me-2" disabled={loading}>
                                {loading ? <CircularProgress size={24} /> : 'Update Trainer'}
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
              {/* notification-box */}
            </div>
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
                    <Link
                      to="#"
                      className="btn btn-white me-2"
                      data-bs-dismiss="modal"
                    >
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
    </>
  );
};

export default EditStaff;



// <div className="notification-box">
//   <div className="msg-sidebar notifications msg-noti">
//     <div className="topnav-dropdown-header">
//       <span>Messages</span>
//     </div>
//     <div className="drop-scroll msg-list-scroll" id="msg_list">
//       <ul className="list-box">
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">R</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   Richard Miles{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item new-message">
//               <div className="list-left">
//                 <span className="avatar">J</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">John Doe</span>
//                 <span className="message-time">1 Aug</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">T</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Tarah Shropshire{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">M</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">Mike Litorus</span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">C</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Catherine Manseau{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">D</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Domenic Houston{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">B</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Buster Wigton{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">R</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Rolland Webber{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">C</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   {" "}
//                   Claire Mapes{" "}
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">M</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   Melita Faucher
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">J</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   Jeffery Lalor
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">L</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">Loren Gatlin</span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//         <li>
//           <Link to="#">
//             <div className="list-item">
//               <div className="list-left">
//                 <span className="avatar">T</span>
//               </div>
//               <div className="list-body">
//                 <span className="message-author">
//                   Tarah Shropshire
//                 </span>
//                 <span className="message-time">12:28 AM</span>
//                 <div className="clearfix" />
//                 <span className="message-content">
//                   Lorem ipsum dolor sit amet, consectetur adipiscing
//                 </span>
//               </div>
//             </div>
//           </Link>
//         </li>
//       </ul>
//     </div>
//     <div className="topnav-dropdown-footer">
//       <Link to="#">See all messages</Link>
//     </div>
//   </div>
// </div>
