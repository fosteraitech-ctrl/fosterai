import { Table } from 'antd';
import React, { useState, useEffect } from 'react';
import Header from '../Header';
import Sidebar from '../Sidebar';
import FeatherIcon from "feather-icons-react";
import { Link } from 'react-router-dom';
import { blogimg2 } from '../imagepath';
import { fetchCourses } from "../../services/Api"; // Adjust the import path as necessary
import { useQuery } from '@tanstack/react-query'; // Import useQuery from React Query


const CoursesList = () => {

  const { data: courseData = [], isLoading, error } = useQuery({
    queryKey: ['courses'],  // This is the unique key for this query
    queryFn: fetchCourses,  // The function to fetch courses
  });


  // Columns for the Ant Design Table
  const columns = [
    {
      title: 'Course Name',
      dataIndex: 'course_name',
      sorter: (a, b) => (a.course_name || '').localeCompare(b.course_name || ''),
      render: (text, record) => (
        <>
          <h2 className="profile-image">
            <Link to="#" className="avatar avatar-sm me-2">
              <img
                className="avatar-img rounded-circle"
                src={record.course_image ? `http://localhost:8081${record.course_image}` : blogimg2}
                alt="Course Image"
              />
            </Link>
            <Link to="#">{record.course_name}</Link>
          </h2>
        </>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'course_category',
      sorter: (a, b) => (a.course_category || '').localeCompare(b.course_category || ''),  // Check for undefined and fallback to empty string
    },
    {
      title: 'Duration (hrs)',
      dataIndex: 'course_duration',
      sorter: (a, b) => (a.course_duration || 0) - (b.course_duration || 0),
    },
    {
      title: 'Price',
      dataIndex: 'course_price',
      sorter: (a, b) => (a.course_price || 0) - (b.course_price || 0),
      render: (text) => `$${text}`, // Format price with dollar sign
    },

    {
      title: 'Actions',
      key: 'actions',
      render: (text, record) => (
        <div className="actions">
          <Link to={`/course/${record._id}`} className="btn btn-sm bg-primary-light me-2">
            <i className="fe fe-pencil"></i> Enroll
          </Link>
        </div>
      ),
    },
  ];

  // Handle loading and error states
  if (isLoading) {
    return <div>Loading courses...</div>;
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <>
      <Header />
      <Sidebar id='menu-item4' id1='menu-items4' activeClassName='appoinment-list' />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Courses</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Courses List</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}

          {/* Table */}
          <div className="row">
            <div className="col-sm-12">
              <div className="card card-table">
                <div className="card-body">
                  <div className="table-responsive">
                    <Table
                      pagination={false}
                      columns={columns}
                      dataSource={courseData?.courses}
                      rowKey={(record) => record._id}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CoursesList;
