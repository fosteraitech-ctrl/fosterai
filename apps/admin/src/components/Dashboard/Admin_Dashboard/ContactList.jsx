import { Table, Spin } from 'antd';
import { Link } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import moment from 'moment';
import Sidebar from "../../Sidebar";
import Header from "../../Header";
import { useQuery } from '@tanstack/react-query';
import { fetchContacts } from "../../../services/Api";

const columns = [
    {
        title: 'Name',
        dataIndex: 'name',
        sorter: (a, b) => a.name.localeCompare(b.name),
    },
    {
        title: 'Email',
        dataIndex: 'email',
    },
    {
        title: 'Subject',
        dataIndex: 'subject',
    },
    {
        title: 'Message',
        dataIndex: 'message',
        render: (text) => (
            <span className="text-truncate d-inline-block" style={{ maxWidth: 320 }} title={text}>
                {text}
            </span>
        ),
    },
    {
        title: 'Received',
        dataIndex: 'createdAt',
        render: (date) => (date ? moment(date).format('DD MMM YYYY, h:mm A') : '-'),
        sorter: (a, b) => new Date(a.createdAt) - new Date(b.createdAt),
        defaultSortOrder: 'descend',
    },
];

const ContactList = () => {
    const { data: contactData, isLoading: isContactLoading, isError: isContactError, error: contactError } = useQuery({
        queryKey: ['contacts'],
        queryFn: fetchContacts,
    });

    const contacts = contactData?.contacts || [];

    if (isContactLoading) {
        return (
            <div className="loader">
                <Spin />
            </div>
        );
    }

    return (
        <>
            <Header />
            <Sidebar id="menu-item" id1="menu-items" activeClassName="admin-dashboard" />
            <div className="page-wrapper">
                <div className="content">
                    {/* Page Header */}
                    <div className="page-header">
                        <div className="row">
                            <div className="col-sm-12">
                                <ul className="breadcrumb">
                                    <li className="breadcrumb-item"><Link to="#">Dashboard</Link></li>
                                    <li className="breadcrumb-item">
                                        <FeatherIcon icon="chevron-right" />
                                    </li>
                                    <li className="breadcrumb-item active">Contacts</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    {/* /Page Header */}

                    <div className="row">
                        <div className="col-sm-12">
                            <div className="card card-table show-entire">
                                <div className="card-body">
                                    {isContactError ? (
                                        <p className="text-danger mb-0">
                                            {contactError?.message || 'Failed to load contact messages.'}
                                        </p>
                                    ) : (
                                        <div className="table-responsive">
                                            <Table
                                                columns={columns}
                                                dataSource={contacts}
                                                rowKey={(record) => record._id}
                                                pagination={{
                                                    total: contacts.length,
                                                    showTotal: (total, range) =>
                                                        `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                                                    pageSize: 10,
                                                }}
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default ContactList;
