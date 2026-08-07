import React, { useMemo, useState } from 'react';
import Header from '../Header';
import Sidebar from '../Sidebar';
import { Link, useNavigate } from 'react-router-dom';
import FeatherIcon from 'feather-icons-react';
import config from '../../services/apiConfig';

const Patient_Settings = () => {
    const navigate = useNavigate();
    const userInfo = useMemo(() => {
        try {
            return JSON.parse(localStorage.getItem('userInfo') || 'null');
        } catch (error) {
            return null;
        }
    }, []);

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handlePasswordChange = async (event) => {
        event.preventDefault();

        if (!userInfo?._id) {
            setIsError(true);
            setStatusMessage('Candidate account not found. Please log in again.');
            return;
        }

        if (newPassword.length < 6) {
            setIsError(true);
            setStatusMessage('New password must be at least 6 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setIsError(true);
            setStatusMessage('New password and confirm password do not match.');
            return;
        }

        setIsSubmitting(true);
        setStatusMessage('');

        try {
            const response = await fetch(`${config.apiBaseUrl}/trainee/change-password`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    traineeId: userInfo._id,
                    currentPassword,
                    newPassword,
                }),
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to update password');
            }

            const updatedUser = {
                ...userInfo,
                mustChangePassword: false,
            };

            localStorage.setItem('userInfo', JSON.stringify(updatedUser));
            setIsError(false);
            setStatusMessage('Password updated successfully. You can continue using your dashboard.');
            setCurrentPassword('');
            setNewPassword('');
            setConfirmPassword('');
        } catch (error) {
            setIsError(true);
            setStatusMessage(error.message || 'Failed to update password');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        localStorage.removeItem('traineeId');
        navigate('/login', { replace: true });
    };

    return (
        <>
            <Header />
            <Sidebar />
            <div className="page-wrapper">
                <div className="content">
                    <div className="page-header">
                        <div className="row">
                            <div className="col-sm-12">
                                <ul className="breadcrumb">
                                    <li className="breadcrumb-item"><Link to="/">Candidate Dashboard</Link></li>
                                    <li className="breadcrumb-item"><i className="feather-chevron-right">
                                        <FeatherIcon icon="chevron-right" />
                                    </i>
                                    </li>
                                    <li className="breadcrumb-item active">Account Settings</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-lg-4">
                            <div className="card">
                                <div className="card-body">
                                    <h4 className="mb-3">Candidate Profile</h4>
                                    <p><strong>Name:</strong> {userInfo?.fullName || 'N/A'}</p>
                                    <p><strong>Email:</strong> {userInfo?.emailAddress || 'N/A'}</p>
                                    <p><strong>Phone:</strong> {userInfo?.phoneNumber || 'N/A'}</p>
                                    <p><strong>Qualification:</strong> {userInfo?.educationLevel || 'N/A'}</p>
                                    <p><strong>Internship Mode:</strong> {userInfo?.internshipMode || 'N/A'}</p>
                                    <p><strong>Status:</strong> {userInfo?.applicationStatus || 'N/A'}</p>
                                    <div className="alert alert-info mt-3 mb-0">
                                        Complete the rest of your profile details after your onboarding is confirmed.
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-8">
                            <div className="card">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <div>
                                            <h4 className="mb-1">Security Settings</h4>
                                            <p className="text-muted mb-0">
                                                Change your temporary password after approval.
                                            </p>
                                        </div>
                                        <button type="button" className="btn btn-outline-danger" onClick={handleLogout}>
                                            Logout
                                        </button>
                                    </div>

                                    {userInfo?.mustChangePassword && (
                                        <div className="alert alert-warning">
                                            You are using a temporary password. Please change it now before continuing.
                                        </div>
                                    )}

                                    {statusMessage && (
                                        <div className={`alert ${isError ? 'alert-danger' : 'alert-success'}`}>
                                            {statusMessage}
                                        </div>
                                    )}

                                    <form onSubmit={handlePasswordChange}>
                                        <div className="row">
                                            <div className="col-12 col-sm-12">
                                                <div className="form-group local-forms">
                                                    <label>Current Password</label>
                                                    <input
                                                        className="form-control"
                                                        type="password"
                                                        value={currentPassword}
                                                        onChange={(event) => setCurrentPassword(event.target.value)}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12 col-sm-12">
                                                <div className="form-group local-forms">
                                                    <label>New Password</label>
                                                    <input
                                                        className="form-control"
                                                        type="password"
                                                        value={newPassword}
                                                        onChange={(event) => setNewPassword(event.target.value)}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12 col-sm-12">
                                                <div className="form-group local-forms">
                                                    <label>Confirm Password</label>
                                                    <input
                                                        className="form-control"
                                                        type="password"
                                                        value={confirmPassword}
                                                        onChange={(event) => setConfirmPassword(event.target.value)}
                                                        required
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-12">
                                                <div className="doctor-submit">
                                                    <button type="submit" className="btn btn-primary submit-form me-2" disabled={isSubmitting}>
                                                        {isSubmitting ? 'Updating...' : 'Update Password'}
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Patient_Settings
