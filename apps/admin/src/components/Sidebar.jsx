/* eslint-disable react/prop-types */
import React from "react";
import { Link, useLocation } from "react-router-dom";
import Scrollbars from "react-custom-scrollbars-2";
import {
  blog,
  dashboard,
  menuicon16,
  patients,
  trainer,
} from "./imagepath";

const isActive = (pathname, routes) => routes.includes(pathname);

const Sidebar = () => {
  const { pathname } = useLocation();

  return (
    <div className="sidebar" id="sidebar">
      <Scrollbars
        autoHide
        autoHideTimeout={1000}
        autoHideDuration={200}
        autoHeight
        autoHeightMin={0}
        autoHeightMax="95vh"
        thumbMinSize={30}
        universal={false}
        hideTracksWhenNotNeeded
      >
        <div className="sidebar-inner slimscroll">
          <div id="sidebar-menu" className="sidebar-menu">
            <ul>
              <li className="menu-title">Main</li>

              <li>
                <Link className={pathname === "/" ? "active" : ""} to="/">
                  <span className="menu-side">
                    <img src={dashboard} alt="" />
                  </span>
                  <span>Admin Dashboard</span>
                </Link>
              </li>

              <li className="menu-title">Interns</li>

              <li>
                <Link className={pathname === "/applications" ? "active" : ""} to="/applications">
                  <span className="menu-side">
                    <img src={patients} alt="" />
                  </span>
                  <span>Applications</span>
                </Link>
              </li>

              <li>
                <Link
                  className={isActive(pathname, ["/internslist", "/addintern"]) ? "active" : ""}
                  to="/internslist"
                >
                  <span className="menu-side">
                    <img src={patients} alt="" />
                  </span>
                  <span>Intern List</span>
                </Link>
              </li>

              <li>
                <Link className={pathname === "/addintern" ? "active" : ""} to="/addintern">
                  <span className="menu-side">
                    <img src={patients} alt="" />
                  </span>
                  <span>Add Intern</span>
                </Link>
              </li>

              <li>
                <Link className={pathname === "/intern-course" ? "active" : ""} to="/intern-course">
                  <span className="menu-side">
                    <img src={patients} alt="" />
                  </span>
                  <span>Assign Course</span>
                </Link>
              </li>

              <li className="menu-title">Team Members</li>

              <li>
                <Link
                  className={isActive(pathname, ["/trainerlist", "/addtrainer"]) ? "active" : ""}
                  to="/trainerlist"
                >
                  <span className="menu-side">
                    <img src={trainer} alt="" />
                  </span>
                  <span>Team Member List</span>
                </Link>
              </li>

              <li>
                <Link className={pathname === "/addtrainer" ? "active" : ""} to="/addtrainer">
                  <span className="menu-side">
                    <img src={trainer} alt="" />
                  </span>
                  <span>Add Team Member</span>
                </Link>
              </li>

              <li className="menu-title">Internship Programs</li>

              <li>
                <Link
                  className={isActive(pathname, ["/courseslist", "/addcourses"]) ? "active" : ""}
                  to="/courseslist"
                >
                  <span className="menu-side">
                    <img src={blog} alt="" />
                  </span>
                  <span>Program List</span>
                </Link>
              </li>

              <li>
                <Link className={pathname === "/addcourses" ? "active" : ""} to="/addcourses">
                  <span className="menu-side">
                    <img src={blog} alt="" />
                  </span>
                  <span>Add Program</span>
              </Link>
              </li>

              <li className="menu-title">CMS</li>
              <li><Link className={pathname === "/cms/services" ? "active" : ""} to="/cms/services"><span>IT Services</span></Link></li>
              <li><Link className={pathname === "/cms/products" ? "active" : ""} to="/cms/products"><span>Enterprise Products</span></Link></li>
              <li><Link className={pathname === "/cms/digital-services" ? "active" : ""} to="/cms/digital-services"><span>Digital Growth Services</span></Link></li>
              <li><Link className={pathname === "/cms/technologies" ? "active" : ""} to="/cms/technologies"><span>Technology Stack</span></Link></li>
              <li><Link className={pathname === "/cms/reviews" ? "active" : ""} to="/cms/reviews"><span>Reviews</span></Link></li>
              <li><Link className={pathname === "/cms/projects" ? "active" : ""} to="/cms/projects"><span>Case Studies</span></Link></li>
              <li><Link className={pathname === "/cms/colleges" ? "active" : ""} to="/cms/colleges"><span>College Collaborations</span></Link></li>
              <li><Link className={pathname === "/cms/gallery" ? "active" : ""} to="/cms/gallery"><span>Community Gallery</span></Link></li>
              <li><Link className={pathname === "/cms/blog" ? "active" : ""} to="/cms/blog"><span>Blog Posts</span></Link></li>
              <li><Link className={pathname === "/cms/stats" ? "active" : ""} to="/cms/stats"><span>Statistics</span></Link></li>

              <li className="menu-title">Page Content</li>
              <li><Link className={pathname === "/content/home-hero" ? "active" : ""} to="/content/home-hero"><span>Home — Hero</span></Link></li>
              <li><Link className={pathname === "/content/home-about" ? "active" : ""} to="/content/home-about"><span>Home — About</span></Link></li>
              <li><Link className={pathname === "/content/site-contact" ? "active" : ""} to="/content/site-contact"><span>Contact Info</span></Link></li>
              <li><Link className={pathname === "/content/site-footer" ? "active" : ""} to="/content/site-footer"><span>Footer</span></Link></li>

              <li className="menu-title">Other</li>

              <li>
                <Link className={pathname === "/contactslist" ? "active" : ""} to="/contactslist">
                  <span className="menu-side">
                    <img src={dashboard} alt="" />
                  </span>
                  <span>Contacts</span>
                </Link>
              </li>

              <li>
                <Link className={pathname === "/settings" ? "active" : ""} to="/settings">
                  <span className="menu-side">
                    <img src={menuicon16} alt="" />
                  </span>
                  <span>Settings</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </Scrollbars>
    </div>
  );
};

export default Sidebar;
