import FeatherIcon from "feather-icons-react";
import Sidebar from "../../Sidebar";
import Header from "../../Header";
import { morning_img_01 } from "../../imagepath";

import { Link } from 'react-router-dom';


const Admin_Dashboard = () => {

 

  return (
    <>
      <Header />
      <Sidebar id="menu-item" id1="menu-items" activeClassName="student-dashboard" />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Dashboard</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Student Dashboard</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}
          <div className="good-morning-blk">
            <div className="row">
              <div className="col-md-6">
                <div className="morning-user">
                  <h2>
                    Good Morning, <span>Student</span>
                  </h2>
                  <p>Have a nice day at work</p>
                </div>
              </div>
              <div className="col-md-6 position-blk">
                <div className="morning-img">
                  <img src={morning_img_01} alt="#" />
                </div>
              </div>
            </div>
          </div>

          <div className="row">
            {/* <div className="col-md-6 col-sm-6 col-lg-6 col-xl-3">
              <div className="dash-widget">
                <div className="dash-boxs comman-flex-center">
                  <img src={ProfileUser} alt="#" />
                </div>
                <div className="dash-content dash-count flex-grow-1">
                  <h4>Interns</h4>
                  <h2>
                    <CountUp delay={0.4} end={hasTrainees ? traineeData.trainees.length : 0} duration={0.6} />
                  </h2>
                </div>
              </div>
            </div> */}
            {/* Other widgets... */}
          </div>

          {/* Display contacts list */}
        
        </div>
      </div>
    </>
  );
};

export default Admin_Dashboard;
