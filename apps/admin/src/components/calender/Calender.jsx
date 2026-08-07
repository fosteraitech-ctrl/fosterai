// /* eslint-disable no-const-assign */
// /* eslint-disable no-unused-vars */
// import React, { useEffect, useState } from "react";

// import { Link } from "react-router-dom";
// import FullCalendar from "@fullcalendar/react";
// import dayGridPlugin from "@fullcalendar/daygrid";
// import timeGridPlugin from "@fullcalendar/timegrid";
// import interactionPlugin from "@fullcalendar/interaction";
// import Header from "../Header";
// import Sidebar from "../Sidebar";
// import FeatherIcon from "feather-icons-react";
// import { DatePicker } from "antd";


// const Calender= () => {
//   const [menu, setMenu] = useState(false);
//   const onChange = (date, dateString) => {
//     // console.log(date, dateString);
//   };

//   const toggleMobileMenu = () => {
//     setMenu(!menu);
//   };
//   const [startDate, setDate] = useState(new Date()),
//     [showCategory, setshowCategory] = useState(false),
//     [showmodel, setshowmodel] = useState(false),
//     [showEvents, setshowEvents] = useState(false),
//     [show, setshow] = useState(false),
//     [iseditdelete, setiseditdelete] = useState(false),
//     [addneweventobj, setaddneweventobj] = useState(null),
//     [isnewevent, setisnewevent] = useState(false),
//     [event_title, setevent_title] = useState(""),
//     [category_color, setcategory_color] = useState(""),
//     [calenderevent, setcalenderevent] = useState(""),
//     [weekendsVisible, setweekendsVisible] = useState(true),
//     [currentEvents, setscurrentEvents] = useState([]),
//     defaultEvents = [
//       {
//         title: "Event Name 4",
//         start: Date.now() + 148000000,
//         className: "bg-purple",
//       },
//       {
//         title: "Test Event 1",
//         start: Date.now(),
//         end: Date.now(),
//         className: "bg-success",
//       },
//       {
//         title: "Test Event 2",
//         start: Date.now() + 168000000,
//         className: "bg-info",
//       },
//       {
//         title: "Test Event 3",
//         start: Date.now() + 338000000,
//         className: "bg-primary",
//       },
//     ];
//   useEffect(() => {
//     let elements = Array.from(
//       document.getElementsByClassName("react-datepicker-wrapper")
//     );
//     elements.map((element) => element.classList.add("width-100"));
//   }, []);

//   const handleChange = (date) => {
//     setDate(date);
//   };
//   const addEvent = () => {
//     setshowEvents(true);
//   };
//   const categoryHandler = () => {
//     setshowCategory(true);
//   };

//   const handleClose = () => {
//     setisnewevent(false);
//     setiseditdelete(false);
//     setshow(false);
//     setshowCategory(false);
//     setshowEvents(false);
//     setshowmodel(false);
//   };

//   const handleEventClick = (clickInfo) => {
//     setiseditdelete(false);
//     setevent_title(clickInfo.event.title);
//     setcalenderevent(clickInfo.event);
//   };

//   const handleDateSelect = (selectInfo) => {
//     setisnewevent(true);
//     setaddneweventobj(selectInfo);
//   };
//   const addnewevent = () => {
//     let calendarApi = addneweventobj.view.calendar;

//     calendarApi.unselect(); // clear date selection

//     if (event_title) {
//       calendarApi.addEvent({
//         id: 10,
//         title: event_title,
//         className: category_color,
//         start: addneweventobj.startStr,
//         end: addneweventobj.endStr,
//         allDay: addneweventobj.allDay,
//       });
//     }
//     setisnewevent(false);
//   };

//   const onupdateModalClose = () => {
//     setiseditdelete(false);
//     setevent_title("");
//   };
//   const oncreateeventModalClose = () => {
//     setevent_title("");
//     setisnewevent(false);
//   };
//   const removeevent = () => {
//     calenderevent.remove();
//     setiseditdelete(false);
//   };
//   const clickupdateevent = () => {
//     const newArray = defaultEvents;
//     for (let i = 0; i < newArray.length; i++) {
//       if (newArray[i].id === parseInt(calenderevent.id)) {
//         newArray[i].title = event_title;
//       }
//     }
//     defaultEvents = newArray;
//     setiseditdelete(false);
//   };

//   const handleClick = () => {
//     setshow(true);
//   };
//  // console.log("showmodel", showmodel);

//   return (
//     <>
//       <div className="main-wrapper">
//         <Header/>
//         <Sidebar/>
//         {/* Page Wrapper */}
//         <div className="page-wrapper">
//           <div className="content container-fluid">
//             {/* Page Header */}
//             <div className="page-header">
//               <div className="row align-items-center">
//                 <div className="col">

//                   <ul className="breadcrumb">
//                     <li className="breadcrumb-item">
//                       <Link to="/admindashboard">Dashboard</Link>
//                     </li>
//                     <li className="breadcrumb-item">
//                 <i className="feather-chevron-right">
//                   <FeatherIcon icon="chevron-right" />
//                   </i>
//               </li>
//                     <li className="breadcrumb-item active">Events</li>
//                   </ul>
//                   <div className="col-auto text-end float-end ms-auto">
//                   <Link to="/addevent" >
//                     {/* <i className="fas fa-plus" /> */}
//                      <div className="col-lg-2 col-sm-12">
//                                 <a
//                                     href="#"
//                                     className="btn btn-primary"
//                                     data-bs-toggle="modal"
//                                     data-bs-target="#add_event"
//                                 >
//                                 Create Event
//                                 </a>
//                         </div>
//                   </Link>
//                 </div>
//                 </div>
//               </div>
//             </div>
//             <div className="page-header">
//               <div className="row align-items-center">
//                 <div className="col" />

//               </div>
//             </div>
//             {/* /Page Header */}
//             <div className="row">
//               <div className="col-lg-12 col-md-12">
//                 <div className="card">
//                   <div className="card-body">
//                     <div id="calendar">
//                       <FullCalendar
//                         plugins={[
//                           dayGridPlugin,
//                           timeGridPlugin,
//                           interactionPlugin,
//                         ]}
//                         headerToolbar={{
//                           left: "prev,next today",
//                           center: "title",
//                           right: "dayGridMonth,timeGridWeek,timeGridDay",
//                         }}
//                         initialView="dayGridMonth"
//                         editable={true}
//                         selectable={true}
//                         selectMirror={true}
//                         dayMaxEvents={true}
//                         weekends={weekendsVisible}
//                         initialEvents={defaultEvents} // alternatively, use the `events` setting to fetch from a feed
//                         select={handleDateSelect}
//                         eventClick={(clickInfo) => handleEventClick(clickInfo)}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Add Event Modal */}
//             <div className="modal fade none-border" id="my_event">
//               <div className="modal-dialog modal-dialog-centered">
//                 <div className="modal-content">
//                   <div className="modal-header">
//                     <h4 className="modal-title">Add Event</h4>

//                     <button
//                       type="button"
//                       className="close"
//                       data-dismiss="modal"
//                       aria-hidden="true"
//                     ></button>
//                   </div>
//                   <div className="modal-body" />

//                 </div>
//               </div>
//             </div>
//             {/* /Add Event Modal */}
//           </div>

//           {/* Footer */}
//         </div>
//         <div id="add_event" className="modal custom-modal fade" role="dialog">
//                 <div className="modal-dialog modal-dialog-centered" role="document">
//                     <div className="modal-content">
//                         <div className="modal-header">
//                             <h5 className="modal-title">Add Event</h5>
//                             <button
//                                 type="button"
//                                 className="btn-close"
//                                 data-bs-dismiss="modal"
//                                 aria-label="Close"
//                             >
//                                 <span aria-hidden="true"></span>
//                             </button>
//                         </div>
//                         <div className="modal-body">
//                             <form>
//                                 <div className="form-group">
//                                     <label>
//                                         Event Name <span className="text-danger">*</span>
//                                     </label>
//                                     <input className="form-control" type="text" />
//                                 </div>
//                                 <div className="form-group">
//                                     <label>
//                                         Event Date <span className="text-danger">*</span>
//                                     </label>
//                                     <div className="cal-icon">
//                                     <DatePicker
//                                      className="form-control datetimepicker"
//                                      onChange={onChange}
//                                        suffixIcon={null}
//                                       />
//                                     </div>
//                                 </div>
//                                 <div className="submit-section">
//                                     <button className="btn btn-primary submit-btn">Submit</button>
//                                 </div>
//                             </form>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//       </div>
//       {/* /Main Wrapper */}
//     </>
//   );
// };

// export default Calender;
/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import Header from "../Header";
import Sidebar from "../Sidebar";
import FeatherIcon from "feather-icons-react";
import { DatePicker } from "antd";

const Calender = () => {
  const [menu, setMenu] = useState(false);
  const [startDate, setDate] = useState(new Date());
  const [showCategory, setshowCategory] = useState(false);
  const [showmodel, setshowmodel] = useState(false);
  const [showEvents, setshowEvents] = useState(false);
  const [show, setshow] = useState(false);
  const [iseditdelete, setiseditdelete] = useState(false);
  const [addneweventobj, setaddneweventobj] = useState(null);
  const [isnewevent, setisnewevent] = useState(false);
  const [event_title, setevent_title] = useState("");
  const [category_color, setcategory_color] = useState("");
  const [calenderevent, setcalenderevent] = useState(null);
  const [weekendsVisible, setweekendsVisible] = useState(true);

  const [defaultEvents, setDefaultEvents] = useState([
    {
      title: "Event Name 4",
      start: new Date(Date.now() + 148000000),
      className: "bg-purple",
    },
    {
      title: "Test Event 1",
      start: new Date(),
      end: new Date(),
      className: "bg-success",
    },
    {
      title: "Test Event 2",
      start: new Date(Date.now() + 168000000),
      className: "bg-info",
    },
    {
      title: "Test Event 3",
      start: new Date(Date.now() + 338000000),
      className: "bg-primary",
    },
  ]);

  useEffect(() => {
    document
      .querySelectorAll(".react-datepicker-wrapper")
      .forEach((el) => el.classList.add("width-100"));
  }, []);

  const handleDateSelect = (selectInfo) => {
    setisnewevent(true);
    setaddneweventobj(selectInfo);
  };

  const handleEventClick = (clickInfo) => {
    setiseditdelete(true);
    setevent_title(clickInfo.event.title);
    setcalenderevent(clickInfo.event);
  };

  const addnewevent = () => {
    if (!event_title || !addneweventobj) return;
    const calendarApi = addneweventobj.view.calendar;
    calendarApi.unselect();
    calendarApi.addEvent({
      title: event_title,
      className: category_color,
      start: addneweventobj.startStr,
      end: addneweventobj.endStr,
      allDay: addneweventobj.allDay,
    });
    setisnewevent(false);
    setevent_title("");
  };

  const removeevent = () => {
    if (calenderevent) calenderevent.remove();
    setiseditdelete(false);
  };

  const handleChange = (date) => setDate(date);
  const onChange = (date, dateString) => {};
  const toggleMobileMenu = () => setMenu(!menu);

  return (
    <div className="main-wrapper">
      <Header />
      <Sidebar />
      <div className="page-wrapper">
        <div className="content container-fluid">
          <div className="page-header">
            <div className="row align-items-center">
              <div className="col">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="/admindashboard">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Events</li>
                </ul>
                <div className="col-auto text-end float-end ms-auto">
                  <a
                    href="#"
                    className="btn btn-primary"
                    data-bs-toggle="modal"
                    data-bs-target="#add_event"
                  >
                    Create Event
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12 col-md-12">
              <div className="card">
                <div className="card-body">
                  <FullCalendar
                    plugins={[
                      dayGridPlugin,
                      timeGridPlugin,
                      interactionPlugin,
                    ]}
                    headerToolbar={{
                      left: "prev,next today",
                      center: "title",
                      right: "dayGridMonth,timeGridWeek,timeGridDay",
                    }}
                    initialView="dayGridMonth"
                    editable={true}
                    selectable={true}
                    selectMirror={true}
                    dayMaxEvents={true}
                    weekends={weekendsVisible}
                    initialEvents={defaultEvents}
                    select={handleDateSelect}
                    eventClick={handleEventClick}
                  />
                </div>
              </div>
            </div>
          </div>

          <div id="add_event" className="modal custom-modal fade" role="dialog">
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Add Event</h5>
                  <button
                    type="button"
                    className="btn-close"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={(e) => { e.preventDefault(); addnewevent(); }}>
                    <div className="form-group">
                      <label>Event Name <span className="text-danger">*</span></label>
                      <input
                        className="form-control"
                        type="text"
                        value={event_title}
                        onChange={(e) => setevent_title(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label>Event Date <span className="text-danger">*</span></label>
                      <div className="cal-icon">
                        <DatePicker
                          className="form-control datetimepicker"
                          onChange={onChange}
                          suffixIcon={null}
                        />
                      </div>
                    </div>
                    <div className="submit-section">
                      <button className="btn btn-primary submit-btn" type="submit">
                        Submit
                      </button>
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

export default Calender;
