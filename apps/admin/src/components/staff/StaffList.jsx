import React, { useState } from 'react';
import { Table, Spin } from 'antd';
import Header from '../Header';
import Sidebar from '../Sidebar';
import { Link } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import { toast } from 'sonner';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import config from '../../services/apiConfig';
import { fetchTrainers } from "../../services/Api";


const deleteTrainer = async (id) => {
  const response = await fetch(`${config.apiBaseUrl}/trainer/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete trainer');
  }
  return response.json();
};

const StaffList = () => {
  const queryClient = useQueryClient();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  // Fetch staff/trainee data using useQuery (React Query v5 requires an object argument)
  const { data: staffData = [], isLoading, error } = useQuery({
    queryKey: ['trainers'], // Unique key for this query
    queryFn: fetchTrainers,  // Function to fetch trainers data
  });
  

  const mutation = useMutation({
    mutationFn: deleteTrainer,
    onSuccess: () => {
      toast.success('Team member deleted successfully');
      // Refetch the trainers data to reflect the deletion
      queryClient.invalidateQueries(['trainers']); // Use an array for the key
    },
    onError: (error) => {
      toast.error('Failed to delete team member');
      console.error('Error deleting trainer:', error);
    },
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this team member?")) {
      mutation.mutate(id);
    } else {
      toast('Team member not deleted');
    }
  };

  // Row selection handling
  const onSelectChange = (newSelectedRowKeys) => {
    setSelectedRowKeys(newSelectedRowKeys);
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };


  const columns = [
    {
      title: 'Name',
      dataIndex: 'trainer_name',
      render: (text, record) => (
        <>
          <h2 className="profile-image">
            <Link to="#" className="avatar avatar-sm me-2">
              <img className="avatar-img rounded-circle" src={`${config.serverBaseUrl}/${record.trainer_image}`} alt="Profile" />
            </Link>
            <Link to="#">{record.trainer_name}</Link>
          </h2>
        </>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'trainer_email',
      sorter: (a, b) => a.trainer_email.length - b.trainer_email.length,
    },
    {
      title: 'Mobile',
      dataIndex: 'trainer_phone_number',
      sorter: (a, b) => a.trainer_phone_number.length - b.trainer_phone_number.length,
    },
    {
      title: 'Expertise',
      dataIndex: 'trainer_expertise',
      sorter: (a, b) => a.trainer_expertise.length - b.trainer_expertise.length,
    },
    {
      title: 'Experience(Years)',
      dataIndex: 'trainer_experience',
      sorter: (a, b) => new Date(a.trainer_experience) - new Date(b.trainer_experience),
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
              <Link className="dropdown-item" to={`/edittrainers/${record._id}`}>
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
        <p className="text-danger mb-0">{error.message || 'Failed to load team members.'}</p>
      </div>
    );
  }

  return (
    <>
      <Header />
      <Sidebar id="menu-item3" id1="menu-items3" activeClassName="staff-list" />
      <div className="page-wrapper">
        <div className="content">
          {/* Page Header */}
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item"><Link to="#">Team Members</Link></li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Team Member List</li>
                </ul>
              </div>
            </div>
          </div>
          {/* /Page Header */}

          <div className="row">
            <div className="col-sm-12">
              <div className="card card-table show-entire">
                <div className="card-body">
                  {/* Table */}
                  <div className="table-responsive doctor-list">
                    <Table
                      rowSelection={rowSelection}
                      columns={columns}
                      dataSource={staffData?.trainers}
                      rowKey={(record) => record._id}
                      pagination={{
                        total: staffData?.trainers.length,
                        showTotal: (total, range) =>
                          `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                        pageSize: 10,
                      }}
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

export default StaffList;
