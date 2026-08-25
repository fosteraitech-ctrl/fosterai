import React, { useState } from 'react'
import Sidebar from '../Sidebar'
import Header from '../Header'
import { Link } from 'react-router-dom'
import FeatherIcon from 'feather-icons-react'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'sonner'
import config from '../../services/apiConfig'

const emptyForm = { currentPassword: '', newPassword: '', confirmPassword: '' }

const SettingsChangePassword = () => {
  const [form, setForm] = useState(emptyForm)

  const mutation = useMutation({
    mutationFn: async () => {
      if (form.newPassword !== form.confirmPassword) {
        throw new Error('New password and confirm password do not match');
      }
      const res = await fetch(`${config.apiBaseUrl}/admin/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: form.currentPassword,
          newPassword: form.newPassword,
        }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || 'Failed to change password');
      return result;
    },
    onSuccess: () => {
      toast.success('Password changed successfully');
      setForm(emptyForm);
    },
    onError: (error) => toast.error(error.message || 'Failed to change password'),
  });

  const onSubmit = (e) => {
    e.preventDefault();
    mutation.mutate();
  };

  return (
    <div>
        <Header/>
        <Sidebar />
        <div className="page-wrapper">
  {/* Page Content */}
  <div className="content container-fluid">
    {/* Page Header */}
    <div className="page-header">
      <div className="row">
        <div className="col-sm-12">
          <ul className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">Dashboard </Link>
            </li>
            <li className="breadcrumb-item">
              <i className="feather-chevron-right">
                <FeatherIcon icon="chevron-right"/>
                </i>
            </li>
            <li className="breadcrumb-item active">Settings</li>
          </ul>
        </div>
      </div>
    </div>
    {/* /Page Header */}
    <div className="settings-menu-links">
      <ul className="nav nav-tabs menu-tabs">
        <li className="nav-item ">
          <Link className="nav-link" to="/settings">
            General Settings
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/localization">
            Localization
          </Link>
        </li>
        <li className="nav-item">
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingsemail">
            Email Settings
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingssocialmedia">
            Social Media Login
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingssociallink">
            Social Links
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingsseo">
            SEO Settings
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingsthem">
            Theme Settings
          </Link>
        </li>
        <li className="nav-item active">
          <Link className="nav-link" to="/settingschangepassword">
            Change Password
          </Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/settingsothers">
            Others
          </Link>
        </li>
      </ul>
    </div>
    <div className="row">
      <div className="col-lg-8">
        <div className="card">
          <div className="card-body">
            <form onSubmit={onSubmit}>
              <div className="row">
                <h4 className="page-title">Change Password</h4>
                <div className="col-12 col-md-6 col-xl-12">
                  <div className="form-group local-forms">
                    <label>
                      Current password <span className="login-danger">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="password"
                      value={form.currentPassword}
                      onChange={(e) => setForm((s) => ({ ...s, currentPassword: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-md-6 col-xl-6">
                  <div className="form-group local-forms">
                    <label>
                      New password <span className="login-danger">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="password"
                      minLength={8}
                      value={form.newPassword}
                      onChange={(e) => setForm((s) => ({ ...s, newPassword: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12 col-md-6 col-xl-6">
                  <div className="form-group local-forms">
                    <label>
                      Confirm password <span className="login-danger">*</span>
                    </label>
                    <input
                      className="form-control"
                      type="password"
                      minLength={8}
                      value={form.confirmPassword}
                      onChange={(e) => setForm((s) => ({ ...s, confirmPassword: e.target.value }))}
                      required
                    />
                  </div>
                </div>
                <div className="col-12">
                  <div className="doctor-submit text-end">
                    <button
                      type="submit"
                      className="btn btn-primary submit-form me-2"
                      disabled={mutation.isPending}
                    >
                      {mutation.isPending ? 'Saving...' : 'Submit'}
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
  {/* /Page Content */}
</div>


    </div>
  )
}

export default SettingsChangePassword
