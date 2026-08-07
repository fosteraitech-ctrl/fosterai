
/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useEffect } from 'react';
import Header from '../Header';
import Sidebar from '../Sidebar';
import { Link, useParams } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import moment from 'moment';
import { useForm } from 'react-hook-form';
import { useQuery, useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import config from '../../services/apiConfig';
import 'bootstrap/dist/css/bootstrap.min.css';

const AddSchedule = () => {
  const { control, handleSubmit, register, reset } = useForm();
  const { id } = useParams();

  const { data: traineeData } = useQuery({
    queryKey: ['trainee', id],
    queryFn: () => fetch(`${config.apiBaseUrl}/trainees/${id}`).then(res => res.json()),
    enabled: !!id, // Only fetch if `id` exists
  });

  useEffect(() => {
    if (traineeData) {
      reset({
        ...traineeData,
        dateOfBirth: traineeData.dateOfBirth ? moment(traineeData.dateOfBirth).format('YYYY-MM-DD') : '',
        StartDate: traineeData.StartDate ? moment(traineeData.StartDate).format('YYYY-MM-DD') : '',
        EndDate: traineeData.EndDate ? moment(traineeData.EndDate).format('YYYY-MM-DD') : '',
        InternsTechnology: traineeData.InternsTechnology?.join(', ') || '',
      });
    }
  }, [traineeData, reset]);

  const addMutation = useMutation({
    mutationKey: 'generateCertificate',
    mutationFn: async (formData) => {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key === 'photo' && formData[key][0]) {
          data.append(key, formData[key][0]);
        } else if (['StartDate', 'EndDate', 'dateOfBirth'].includes(key)) {
          data.append(key, new Date(formData[key]).toISOString());
        } else if (key === 'InternsTechnology') {
          formData[key].split(',').forEach(course => data.append(key, course.trim()));
        } else {
          data.append(key, formData[key]);
        }
      });

      const response = await fetch("http://localhost:8080/api/download-certificate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.fullName,
          startDate: formData.StartDate,
          endDate: formData.EndDate,
          email: formData.email,
          phone: formData.phone,
          dateOfBirth: formData.dateOfBirth,
          InternsTechnology: formData.InternsTechnology,
        }),
      });

      if (!response.ok) throw new Error('Failed to generate certificate');

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${formData.fullName.replace(/\s+/g, "_")}_certificate.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      return formData;
    },

    onSuccess: () => {
      toast.success('Intern Added by Admin successfully');
      reset();
      // navigate('/trainees');  // Use `navigate` to redirect
    },
    onError: (error) => {
      toast.error('Intern Does not exits');
      console.error('Submission error:', error);
    }
  });

  const onSubmit = (data) => {
    addMutation.mutate(data);
  };



  return (
    <div>
      <Header />
      <Sidebar id="menu-item5" id1="menu-items5" activeClassName="add-shedule" />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Doctor Schedule</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Add Schedule</li>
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
                          <h4>Add Schedule</h4>
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-12">
                        <div className="form-group local-forms">
                          <label>Full Name <span className="login-danger">*</span></label>
                          <input className="form-control" type="text" {...register('fullName', { required: true })} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Email <span className="login-danger">*</span></label>
                          <input className="form-control" type="email" {...register('email')} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Phone <span className="login-danger">*</span></label>
                          <input className="form-control" type="text" {...register('phone')} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Start Date</label>
                          <input className="form-control" type="date" {...register('StartDate')} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>End Date</label>
                          <input className="form-control" type="date" {...register('EndDate')} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Date of Birth</label>
                          <input className="form-control" type="date" {...register('dateOfBirth')} />
                        </div>
                      </div>

                      <div className="col-12 col-md-6 col-xl-12">
                        <div className="form-group local-forms">
                          <label>Courses Interested (comma separated)</label>
                          <input className="form-control" type="text" {...register('InternsTechnology')} />
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="doctor-submit text-end">
                          <button type="submit" className="btn btn-primary submit-form me-2">
                            Download Certificate
                          </button>
                          <button type="button" className="btn btn-secondary me-2 cancel-form" onClick={() => reset()}>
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
    </div >
  );
};

export default AddSchedule;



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
//                 <span className="message-author">Richard Miles </span>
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
//                 <span className="message-author"> Tarah Shropshire </span>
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
//                 <span className="message-author"> Catherine Manseau </span>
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
//                 <span className="message-author"> Domenic Houston </span>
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
//                 <span className="message-author"> Buster Wigton </span>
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
//                 <span className="message-author"> Rolland Webber </span>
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
//                 <span className="message-author"> Claire Mapes </span>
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
//                 <span className="message-author">Melita Faucher</span>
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
//                 <span className="message-author">Jeffery Lalor</span>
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
//                 <span className="message-author">Tarah Shropshire</span>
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
