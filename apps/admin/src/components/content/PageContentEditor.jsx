import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Spin } from 'antd';
import FeatherIcon from 'feather-icons-react';
import { toast } from 'sonner';
import Header from '../Header';
import Sidebar from '../Sidebar';
import config from '../../services/apiConfig';

const configMap = {
  'home-hero': {
    heading: 'Home Page — Hero Section',
    fields: [
      { name: 'eyebrow', label: 'Eyebrow Text', type: 'text' },
      { name: 'heading', label: 'Main Heading', type: 'textarea' },
      { name: 'subtitle', label: 'Subtitle', type: 'textarea' },
      { name: 'ctaPrimaryLabel', label: 'Primary Button Label', type: 'text' },
      { name: 'ctaSecondaryLabel', label: 'Secondary Button Label', type: 'text' },
    ],
  },
  'home-about': {
    heading: 'Home Page — About Section',
    fields: [
      { name: 'heading', label: 'Section Heading', type: 'textarea' },
      { name: 'description', label: 'Description', type: 'textarea' },
      { name: 'missionTitle', label: 'Mission Title', type: 'text' },
      { name: 'missionText', label: 'Mission Text', type: 'textarea' },
      { name: 'visionTitle', label: 'Vision Title', type: 'text' },
      { name: 'visionText', label: 'Vision Text', type: 'textarea' },
    ],
  },
  'site-contact': {
    heading: 'Site-Wide — Contact Info',
    fields: [
      { name: 'phone', label: 'Phone Number', type: 'text' },
      { name: 'whatsapp', label: 'WhatsApp Number (digits only, with country code)', type: 'text' },
      { name: 'email', label: 'Email Address(es)', type: 'text' },
      { name: 'website', label: 'Website', type: 'text' },
      { name: 'address', label: 'Address', type: 'text' },
    ],
  },
  'site-footer': {
    heading: 'Site-Wide — Footer',
    fields: [
      { name: 'tagline', label: 'Footer Tagline', type: 'textarea' },
      { name: 'copyrightText', label: 'Copyright Text', type: 'text' },
      { name: 'facebookUrl', label: 'Facebook URL', type: 'text' },
      { name: 'linkedinUrl', label: 'LinkedIn URL', type: 'text' },
      { name: 'instagramUrl', label: 'Instagram URL', type: 'text' },
    ],
  },
};

const PageContentEditor = () => {
  const { key } = useParams();
  const ui = configMap[key];
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({});

  const { data, isLoading } = useQuery({
    queryKey: ['site-content', key],
    queryFn: async () => {
      const res = await fetch(`${config.apiBaseUrl}/site-content/${key}`);
      if (!res.ok) throw new Error('Failed to fetch content');
      return res.json();
    },
    enabled: Boolean(ui),
  });

  useEffect(() => {
    if (data?.data) {
      setFormData((prev) => ({ ...prev, ...data.data }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch(`${config.apiBaseUrl}/site-content/${key}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || 'Failed to save content');
      return result;
    },
    onSuccess: () => {
      toast.success('Content saved. Live on the website now.');
      queryClient.invalidateQueries({ queryKey: ['site-content', key] });
    },
    onError: (error) => toast.error(error.message || 'Failed to save content'),
  });

  if (!ui) {
    return (
      <>
        <Header />
        <Sidebar />
        <div className="page-wrapper">
          <div className="content">
            <p className="text-danger mb-0">Unknown content block: {key}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Header />
      <Sidebar />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <ul className="breadcrumb">
              <li className="breadcrumb-item"><Link to="#">Page Content</Link></li>
              <li className="breadcrumb-item"><FeatherIcon icon="chevron-right" /></li>
              <li className="breadcrumb-item active">{ui.heading}</li>
            </ul>
          </div>

          <div className="card">
            <div className="card-body">
              {isLoading ? (
                <div className="loader">
                  <Spin />
                </div>
              ) : (
                <div className="row g-3">
                  {ui.fields.map((field) => (
                    <div className="col-12" key={field.name}>
                      <label className="mb-1 d-block">{field.label}</label>
                      {field.type === 'textarea' ? (
                        <textarea
                          className="form-control"
                          rows={3}
                          value={formData[field.name] || ''}
                          onChange={(e) => setFormData((s) => ({ ...s, [field.name]: e.target.value }))}
                        />
                      ) : (
                        <input
                          className="form-control"
                          type="text"
                          value={formData[field.name] || ''}
                          onChange={(e) => setFormData((s) => ({ ...s, [field.name]: e.target.value }))}
                        />
                      )}
                    </div>
                  ))}
                  <div className="col-12 text-end">
                    <button
                      type="button"
                      className="btn btn-primary"
                      disabled={saveMutation.isPending}
                      onClick={() => saveMutation.mutate()}
                    >
                      {saveMutation.isPending ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PageContentEditor;
