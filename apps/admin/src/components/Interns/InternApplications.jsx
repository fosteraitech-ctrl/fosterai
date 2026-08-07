import { useEffect, useState } from 'react';
import { Table } from 'antd';
import { Link } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import FeatherIcon from 'feather-icons-react';
import moment from 'moment';
import { toast } from 'sonner';
import Header from '../Header';
import Sidebar from '../Sidebar';
import config from '../../services/apiConfig';
import { searchnormal } from '../imagepath';

const fetchInternApplications = async () => {
  const response = await fetch(`${config.apiBaseUrl}/trainee?role=Intern&applicationStatus=pending`);

  if (!response.ok) {
    throw new Error('Failed to fetch internship applications');
  }

  return response.json();
};

const InternApplications = () => {
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState('');
  const [technologyFilter, setTechnologyFilter] = useState('all');
  const [filteredData, setFilteredData] = useState([]);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['intern-applications'],
    queryFn: fetchInternApplications,
  });

  const approveMutation = useMutation({
    mutationFn: async (applicationId) => {
      const response = await fetch(`${config.apiBaseUrl}/applications/${applicationId}/approve`, {
        method: 'POST',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to approve application');
      }

      return result;
    },
    onSuccess: (result) => {
      toast.success(`Application approved. Temporary password: ${result.temporaryPassword}`);
      queryClient.invalidateQueries({ queryKey: ['intern-applications'] });
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to approve application');
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ applicationId, rejectedReason }) => {
      const response = await fetch(`${config.apiBaseUrl}/applications/${applicationId}/reject`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ rejectedReason }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to reject application');
      }

      return result;
    },
    onSuccess: () => {
      toast.success('Application rejected successfully');
      queryClient.invalidateQueries({ queryKey: ['intern-applications'] });
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to reject application');
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (applicationId) => {
      const response = await fetch(`${config.apiBaseUrl}/trainee/${applicationId}`, {
        method: 'DELETE',
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || 'Failed to delete application');
      }
      return result;
    },
    onSuccess: () => {
      toast.success('Application deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['intern-applications'] });
    },
    onError: (error) => {
      toast.error(error.message || 'Failed to delete application');
    },
  });

  useEffect(() => {
    if (!data?.trainees) {
      setFilteredData([]);
      return;
    }

    if (!searchTerm.trim()) {
      setFilteredData(data.trainees);
      return;
    }

    const normalizedSearch = searchTerm.toLowerCase();
    const bySearch = data.trainees.filter((application) =>
      application.fullName?.toLowerCase().includes(normalizedSearch) ||
      application.emailAddress?.toLowerCase().includes(normalizedSearch) ||
      application.phoneNumber?.includes(searchTerm) ||
      application.educationLevel?.toLowerCase().includes(normalizedSearch) ||
      application.collageName?.toLowerCase().includes(normalizedSearch) ||
      application.InternsTechnology?.toLowerCase().includes(normalizedSearch)
    );

    const byTechnology = technologyFilter === 'all'
      ? bySearch
      : bySearch.filter((application) => {
          const interested = application.InternsTechnology || (Array.isArray(application.coursesInterested) ? application.coursesInterested[0] : '');
          return String(interested || '').toLowerCase() === technologyFilter.toLowerCase();
        });

    setFilteredData(byTechnology);
  }, [data, searchTerm, technologyFilter]);

  const columns = [
    {
      title: 'Applicant',
      dataIndex: 'fullName',
      render: (_, record) => (
        <div>
          <div className="fw-semibold">{record.fullName || 'N/A'}</div>
          <small className="text-muted">{record.internshipMode || 'Mode not selected'}</small>
        </div>
      ),
    },
    {
      title: 'Email',
      dataIndex: 'emailAddress',
    },
    {
      title: 'Phone',
      dataIndex: 'phoneNumber',
    },
    {
      title: 'Qualification',
      dataIndex: 'educationLevel',
      render: (value) => value || 'N/A',
    },
    {
      title: 'College',
      dataIndex: 'collageName',
      render: (value) => value || 'N/A',
    },
    {
      title: 'Technology',
      render: (_, record) =>
        record.InternsTechnology ||
        (Array.isArray(record.coursesInterested) && record.coursesInterested.length ? record.coursesInterested[0] : 'N/A'),
    },
    {
      title: 'Course Interest',
      dataIndex: 'coursesInterested',
      render: (value) => (Array.isArray(value) && value.length ? value.join(', ') : 'N/A'),
    },
    {
      title: 'Mode',
      dataIndex: 'internshipMode',
      render: (value) => value || 'N/A',
    },
    {
      title: 'Applied On',
      dataIndex: 'applyDate',
      render: (value) => (value ? moment(value).format('DD-MM-YYYY') : 'N/A'),
    },
    {
      title: 'Details',
      render: (_, record) => (
        <Link to={`/studentdetails/${record._id}`} className="btn btn-primary btn-sm">
          View
        </Link>
      ),
    },
    {
      title: 'Action',
      render: (_, record) => (
        <div className="d-flex gap-2">
          <button
            type="button"
            className="btn btn-success btn-sm"
            onClick={() => approveMutation.mutate(record._id)}
            disabled={approveMutation.isPending || rejectMutation.isPending}
          >
            Approve
          </button>
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => {
              const rejectedReason = window.prompt('Optional rejection reason');
              rejectMutation.mutate({ applicationId: record._id, rejectedReason });
            }}
            disabled={approveMutation.isPending || rejectMutation.isPending}
          >
            Reject
          </button>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm"
            onClick={() => {
              if (window.confirm('Delete this application?')) {
                deleteMutation.mutate(record._id);
              }
            }}
            disabled={approveMutation.isPending || rejectMutation.isPending || deleteMutation.isPending}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <>
      <Header />
      <Sidebar id="menu-item2" id1="menu-items2" activeClassName="intern-applications" />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Intern</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Internship Applications</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-sm-12">
              <div className="card card-table show-entire">
                <div className="card-body">
                  <div className="page-table-header mb-2">
                    <div className="row align-items-center">
                      <div className="col">
                        <div className="doctor-table-blk">
                          <h3>Internship Applications</h3>
                          <p className="mb-0 text-muted">
                            New website applicants are listed here for review before you add them as approved interns.
                          </p>
                        </div>
                      </div>
                      <div className="col-auto">
                        <select
                          className="form-control"
                          value={technologyFilter}
                          onChange={(event) => setTechnologyFilter(event.target.value)}
                        >
                          <option value="all">All Technologies</option>
                          <option value="AI/ML">AI/ML</option>
                          <option value="MERN Stack">MERN Stack</option>
                          <option value="Data Analytics">Data Analytics</option>
                          <option value="AWS DevOps">AWS DevOps</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="doctor-search-blk mb-4">
                    <div className="top-nav-search table-search-blk">
                      <form onSubmit={(event) => event.preventDefault()}>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search by name, email, phone, qualification, or internship mode..."
                          value={searchTerm}
                          onChange={(event) => setSearchTerm(event.target.value)}
                        />
                        <button type="submit" className="btn">
                          <img src={searchnormal} alt="Search" />
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="table-responsive doctor-list">
                    {isLoading ? (
                      <div className="text-center py-4">Loading applications...</div>
                    ) : isError ? (
                      <div className="text-center py-4">Error: {error.message}</div>
                    ) : filteredData.length > 0 ? (
                      <Table
                        pagination={{
                          showTotal: (total, range) =>
                            `Showing ${range[0]} to ${range[1]} of ${total} applications`,
                        }}
                        columns={columns}
                        dataSource={filteredData}
                        rowKey={(record) => record._id}
                      />
                    ) : (
                      <div className="text-center py-4">No internship applications found.</div>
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

export default InternApplications;
