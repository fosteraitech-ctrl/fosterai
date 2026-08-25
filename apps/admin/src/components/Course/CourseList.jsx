import React, { useState, useEffect } from 'react';
import { Table, Spin } from 'antd';
import Header from '../Header';
import Sidebar from '../Sidebar';
import FeatherIcon from "feather-icons-react";
import { onShowSizeChange, itemRender } from '../Pagination';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import moment from 'moment';
import { Link } from 'react-router-dom';
import { toast } from 'sonner';
import { blogimg2 } from '../imagepath';
import config from '../../services/apiConfig';
import { fetchCourses } from "../../services/Api"; // Adjust the import path as necessary


// Delete course API
const deleteCourse = async (id) => {
  const response = await fetch(`${config.apiBaseUrl}/course/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete course');
  }
  return response.json();
};

const CoursesList = () => {
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);
  const queryClient = useQueryClient();

  // Use the object form for useQuery (React Query v5)
  const { data: courseData = [], isLoading, error } = useQuery({
    queryKey: ['courses'],  // This is the unique key for this query
    queryFn: fetchCourses,  // The function to fetch courses
  });

  // Filter data based on search term
  useEffect(() => {
    if (!courseData?.courses) {
      setFilteredData([]);
      return;
    }

    if (!searchTerm.trim()) {
      setFilteredData(courseData.courses);
      return;
    }

    const filtered = courseData.courses.filter(course =>
      course.course_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.course_category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.course_duration?.toString().includes(searchTerm) ||
      moment(course.course_start_date).format('DD-MM-YYYY').includes(searchTerm)
    );

    setFilteredData(filtered);
  }, [courseData, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };
  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };


  // Mutation for deleting a course
  const mutation = useMutation({
    mutationFn: deleteCourse,
    onSuccess: () => {
      toast.success('Program deleted successfully');
      // Refetch the courses data after successful deletion
      queryClient.invalidateQueries(['courses']);  // Invalidating will refetch the data
    },
    onError: (error) => {
      toast.error('Failed to delete program');
      console.error('Error deleting course:', error);
    },
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this program?")) {
      mutation.mutate(id);  // Trigger the delete mutation
    } else {
      toast('Program not deleted');
    }
  };

  // Columns for the Ant Design Table
  const columns = [
    {
      title: 'Program Name',
      dataIndex: 'course_name',
      sorter: (a, b) => (a.course_name || '').localeCompare(b.course_name || ''),
      render: (text, record) => (
        <>
          <h2 className="profile-image">
            <Link to="#" className="avatar avatar-sm me-2">
              <img
                className="avatar-img rounded-circle"
                src={record.course_image ? `${config.serverBaseUrl}${record.course_image}` : blogimg2}
                alt="Course Image"
              />
            </Link>
            <Link to="#">{record.course_name}</Link>
          </h2>
        </>
      ),
    },
    {
      title: 'Technologies Covered',
      dataIndex: 'course_category',
      sorter: (a, b) => (a.course_category || '').localeCompare(b.course_category || ''),  // Check for undefined and fallback to empty string
    },
    {
      title: 'Duration',
      dataIndex: 'course_duration',
      sorter: (a, b) => (a.course_duration || 0) - (b.course_duration || 0),
    },
    {
      title: 'Start Date',
      dataIndex: 'course_start_date',
      // Sorting by converting date strings to Date objects
      sorter: (a, b) => new Date(a.course_start_date) - new Date(b.course_start_date),
      render: (text, record) => moment(record.course_start_date).format('DD-MM-YYYY'),  // Formatting date
    },
    {
      title: 'Status',
      dataIndex: 'course_status',
      render: (status) => (status ? 'Active' : 'Inactive'),
      sorter: (a, b) => (a.course_status ? 1 : 0) - (b.course_status ? 1 : 0),
    },
    {
      title: "",
      dataIndex: "FIELD8",
      render: (text, record) => (
        <div className="text-end">
          <div className="dropdown dropdown-action">
            <Link to="#" className="action-icon dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">
              <i className="fas fa-ellipsis-v" />
            </Link>
            <div className="dropdown-menu dropdown-menu-end">
              <Link className="dropdown-item" to={`/editappoinments/${record._id}`}>
                <i className="far fa-edit me-2" /> Edit
              </Link>
              <button className="dropdown-item" onClick={() => handleDelete(record._id)}>
                <i className="fa fa-trash-alt m-r-5"></i> Delete
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  // Handle loading and error states
  if (isLoading) {
    return (
      <div className="loader">
        <Spin />
      </div>
    );
  }

  if (error) {
    return (
      <div className="loader">
        <p className="text-danger mb-0">{error.message || 'Failed to load programs.'}</p>
      </div>
    );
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
                    <Link to="#">Programs</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Programs List</li>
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
                  {/* Search Form */}
                  <div className="table-top">
                    <div className="row">
                      <div className="col-sm-8 col-6">
                        <div className="form-group">
                          <div className="search-set">
                            <input
                              type="text"
                              className="form-control"
                              placeholder="Search programs..."
                              value={searchTerm}
                              onChange={handleSearch}
                            />
                            <div className="search-input">
                              <i className="fas fa-search" />
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="col-sm-4 col-6">
                        <div className="d-flex justify-content-end">
                          <p className="mb-0">
                            Showing {filteredData.length} of {courseData?.courses?.length || 0} programs
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Search Form */}

                  <div className="table-responsive">
                    <Table
                      pagination={{
                        total: filteredData.length,
                        showTotal: (total, range) =>
                          `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                        onShowSizeChange: onShowSizeChange,
                        itemRender: itemRender,
                      }}
                      columns={columns}
                      dataSource={filteredData}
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
