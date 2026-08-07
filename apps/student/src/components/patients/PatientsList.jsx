import React, { useState } from 'react';
import { Table } from "antd";
import Header from '../Header';
import Sidebar from '../Sidebar';
import { onShowSizeChange, itemRender } from '../Pagination';
import { plusicon, refreshicon, searchnormal } from '../imagepath';
import { Link } from 'react-router-dom';
import FeatherIcon from "feather-icons-react";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import config from '../../services/apiConfig';
import { fetchTrainees } from "../../services/Api";

const deleteTrainee = async (id) => {
  const response = await fetch(`${config.apiBaseUrl}/trainee/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete trainee');
  }
  return response.json();
};

const PatientsList = () => {
  const queryClient = useQueryClient();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const { data: traineeData, isLoading: isLoadingTrainee, isError: isErrorTrainee, error: traineeError } = useQuery({
    queryKey: ['trainees'],
    queryFn: fetchTrainees,
  });

  console.log('Trainee Data State:', traineeData?.trainees);

  const mutation = useMutation({
    mutationFn: deleteTrainee,
    onSuccess: () => {
      toast.success('Trainee deleted successfully');
      queryClient.invalidateQueries('trainees');
    },
    onError: (error) => {
      toast.error('Failed to delete trainee');
      console.error('Error deleting trainee:', error);
    },
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this trainee?")) {
      mutation.mutate(id);
    } else {
      toast('Trainee not deleted');
    }
  };

  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  // Handle loading state
  if (isLoadingTrainee) {
    return <div>Loading...</div>;
  }

  // Handle error state with detailed message
  if (isErrorTrainee) {
    console.error('Error fetching trainee data:', traineeError);
    return <div>Error loading data</div>;
  }


  const columns = [
    {
      title: "Trainee Name",
      dataIndex: "fullName",
      sorter: (a, b) => a.fullName.length - b.fullName.length,
      render: (text, record) => (
        <h2 className="profile-image">
          <Link to="#" className="avatar avatar-sm me-2">
            <img
              className="avatar-img rounded-circle"
              src={`${config.serverBaseUrl}/${record.photo}`}
              alt="#"
            />
          </Link>
          <Link to="#">{record.fullName}</Link>
        </h2>
      )
    },
    {
      title: "Trainee ID",
      dataIndex: "_id",
      sorter: (a, b) => a._id.length - b._id.length
    },
    {
      title: "Added By",
      dataIndex: "role",
      sorter: (a, b) => a.role.length - b.role.length
    },
    {
      title: "Email",
      dataIndex: "emailAddress",
      sorter: (a, b) => a.emailAddress.length - b.emailAddress.length
    },
    {
      title: "Phone No.",
      dataIndex: "phoneNumber",
      sorter: (a, b) => a.phoneNumber.length - b.phoneNumber.length,
      render: (text, record) => (
        <Link to="#">{record.phoneNumber}</Link>
      )
    },
    {
      title: "Start Date",
      dataIndex: "StartDate",
      sorter: (a, b) => a.StartDate.length - b.StartDate.length
    },
    {
      title: "End Date",
      dataIndex: "EndDate",
      sorter: (a, b) => a.EndDate.length - b.EndDate.length
    },
    {
      title: "",
      dataIndex: "FIELD8",
      render: (text, record) => (
        <div className="text-end">
          <div className="dropdown dropdown-action">
            <Link
              to="#"
              className="action-icon dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fas fa-ellipsis-v" />
            </Link>
            <div className="dropdown-menu dropdown-menu-end">
              <Link className="dropdown-item" to={`/editintern/${record._id}`}>
                <i className="far fa-edit me-2" />
                Edit
              </Link>
              <button
                className="dropdown-item"
                onClick={() => handleDelete(record._id)}
              >
                <i className="fa fa-trash-alt m-r-5"></i> Delete
              </button>
            </div>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <Header />
      <Sidebar id='menu-item2' id1='menu-items2' activeClassName='patient-list' />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Trainee </Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Trainee List</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}
          <div className="row">
            <div className="col-sm-12">
              <div className="card card-table show-entire">
                <div className="card-body">
                  {/* Table Header */}
                  <div className="page-table-header mb-2">
                    <div className="row align-items-center">
                      <div className="col">
                        <div className="doctor-table-blk">
                          <h3>Trainee List</h3>
                          <div className="doctor-search-blk">
                            <div className="top-nav-search table-search-blk">
                              <form>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Search here"
                                />
                                <Link className="btn">
                                  <img
                                    src={searchnormal}
                                    alt="#"
                                  />
                                </Link>
                              </form>
                            </div>
                            <div className="add-group">
                              <Link
                                to="/addintern"
                                className="btn btn-primary add-pluss ms-2"
                              >
                                <img src={plusicon} alt="#" />
                              </Link>
                              <Link
                                to="#"
                                className="btn btn-primary doctor-refresh ms-2"
                              >
                                <img src={refreshicon} alt="#" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* /Table Header */}
                  <div className="table-responsive doctor-list">
                    {traineeData?.trainees?.length > 0 ? (
                      <Table
                        pagination={{
                          total: traineeData?.trainees?.length,
                          showTotal: (total, range) =>
                            `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                          onShowSizeChange: onShowSizeChange,
                          itemRender: itemRender,
                        }}
                        columns={columns}
                        dataSource={traineeData?.trainees}
                        rowSelection={rowSelection}
                        rowKey={(record) => record._id}
                      />
                    ) : (
                      <div>No data available</div>
                    )}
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

export default PatientsList;
