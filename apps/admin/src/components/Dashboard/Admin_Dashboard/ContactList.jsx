import Sidebar from "../../Sidebar";
import Header from "../../Header";
import { useQuery } from '@tanstack/react-query';
import { fetchContacts } from "../../../services/Api";


const ContactList = () => {
    const { data: contactData, isLoading: isContactLoading, isError: isContactError, error: contactError } = useQuery({
        queryKey: ['contacts'],
        queryFn: fetchContacts,
        onSuccess: (data) => {
            console.log('Contacts successfully fetched in ContactList:', data);
        },
        onError: (error) => {
            console.error('Error fetching contacts:', error.message);
        },
    });
    const hasContacts = contactData?.contacts?.length > 0;

    return (
        <>
            <Header />
            <Sidebar id="menu-item" id1="menu-items" activeClassName="admin-dashboard" />
            <div className="page-wrapper">
                <div className="content">
                    {/* Display contacts list */}
                    {isContactLoading ? (
                        <div>Loading contact data...</div>
                    ) : isContactError ? (
                        <div>Error: {contactError.message}</div>
                    ) : hasContacts ? (
                        <div className="row">
                            <div className="col-12 col-xl-12">
                                <div className="card">
                                    <div className="card-block table-dash">
                                        <div className="table-responsive">
                                            <table className="table mb-0 border-0 datatable custom-table">
                                                <thead>
                                                    <tr>
                                                        <th>
                                                            <div className="form-check check-tables">
                                                                <input
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    defaultValue="something"
                                                                />
                                                            </div>
                                                        </th>
                                                        <th>Contact Name</th>
                                                        <th>Email</th>
                                                        <th>Subject</th>
                                                        <th>Message</th>
                                                        <th />
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {contactData.contacts.map((contact) => (
                                                        <tr key={contact._id}>
                                                            <td>
                                                                <div className="form-check check-tables">
                                                                    <input
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        defaultValue="something"
                                                                    />
                                                                </div>
                                                            </td>
                                                            <td>{contact.name}</td>
                                                            <td>{contact.email}</td>
                                                            <td>{contact.subject}</td>
                                                            <td>{contact.message}</td>
                                                            <td />
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div>No contacts available.</div>
                    )}
                </div>
            </div>
        </>
    );
};

export default ContactList;
