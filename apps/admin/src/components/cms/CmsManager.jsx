import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Table } from 'antd';
import FeatherIcon from 'feather-icons-react';
import { toast } from 'sonner';
import Header from '../Header';
import Sidebar from '../Sidebar';
import config from '../../services/apiConfig';

const configMap = {
  services: { heading: 'IT Services', title: 'Service Name', subtitle: 'Short Tagline (used on homepage cards)', category: 'Category (e.g. Software Engineering, AI & Data, Cloud & Infrastructure, Consulting & Staffing)' },
  products: { heading: 'Enterprise Products', title: 'Product Name', subtitle: 'Tagline', category: 'Industry (e.g. Education, Healthcare, Construction, Business Operations, AI & Automation)' },
  'digital-services': { heading: 'Digital Growth Services', title: 'Service Name', subtitle: '', category: '' },
  technologies: { heading: 'Technology Stack', title: 'Technology Name', subtitle: 'Short Label', category: 'Icon Key (react, node, python, aws, mongodb, docker)' },
  reviews: { heading: 'Reviews', title: 'Student Name', subtitle: 'College Name', category: 'Internship Domain' },
  projects: { heading: 'Case Studies', title: 'Project Title', subtitle: 'Technologies Used (comma separated)', category: 'Solution Category (AI/ML, MERN Stack, Cloud, Data Analytics)' },
  colleges: { heading: 'College Collaborations', title: 'College Name', subtitle: 'Logo Label', category: '' },
  stats: { heading: 'Statistics', title: 'Metric Label', subtitle: 'Counter Value (e.g. 1500+)', category: '' },
  gallery: { heading: 'Internship Community Gallery', title: 'Event/Batch Title', subtitle: 'Batch/Program Label', category: 'Gallery Category' },
  blog: { heading: 'Blog Posts', title: 'Blog Title', subtitle: 'Author Name', category: 'Tag / Category' },
};
const REVIEW_DOMAINS = ['AI/ML', 'Data Analytics', 'MERN Stack', 'AWS DevOps'];
const ICON_OPTIONS = [
  { value: 'laptop-code', label: 'Laptop / Code (Software, Web)' },
  { value: 'mobile', label: 'Mobile (Apps)' },
  { value: 'paint-brush', label: 'Paint Brush (Design)' },
  { value: 'plug', label: 'Plug (API / Integration)' },
  { value: 'brain', label: 'Brain (AI)' },
  { value: 'chart-line', label: 'Chart Line (Data / Analytics / SEO)' },
  { value: 'cloud', label: 'Cloud' },
  { value: 'server', label: 'Server (DevOps / Infra)' },
  { value: 'users-cog', label: 'Users Cog (Staffing / HRMS)' },
  { value: 'headset', label: 'Headset (Support / Marketing)' },
  { value: 'lightbulb', label: 'Lightbulb (Consulting)' },
  { value: 'school', label: 'School (Education)' },
  { value: 'hospital', label: 'Hospital (Healthcare)' },
  { value: 'hard-hat', label: 'Hard Hat (Construction)' },
  { value: 'ticket', label: 'Ticket' },
  { value: 'file-contract', label: 'File Contract (SLA)' },
  { value: 'address-book', label: 'Address Book (CRM)' },
  { value: 'robot', label: 'Robot (AI / Automation)' },
  { value: 'briefcase', label: 'Briefcase (Business)' },
  { value: 'code', label: 'Code (Generic)' },
];

const emptyForm = {
  title: '',
  subtitle: '',
  description: '',
  link: '',
  category: '',
  sortOrder: 0,
  image: null,
  batch: '',
  interns: '',
  cta: 'Case Study',
  slug: '',
  iconKey: '',
  longDesc: '',
  features: '',
  idealFor: '',
  content: '',
};

const CmsManager = () => {
  const { type = 'reviews' } = useParams();
  const ui = configMap[type] || configMap.reviews;
  const isReviews = type === 'reviews';
  const isProjects = type === 'projects';
  const isColleges = type === 'colleges';
  const isStats = type === 'stats';
  const isGallery = type === 'gallery';
  const isServices = type === 'services';
  const isProducts = type === 'products';
  const isDigitalServices = type === 'digital-services';
  const isBlog = type === 'blog';
  const hasSlugAndDetail = isServices || isProducts;
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState(emptyForm);

  const { data, isLoading } = useQuery({
    queryKey: ['cms', type],
    queryFn: async () => {
      const res = await fetch(`${config.apiBaseUrl}/cms/${type}`);
      if (!res.ok) throw new Error('Failed to fetch data');
      return res.json();
    },
  });

  const buildPayload = () => {
    const payload = new FormData();
    payload.append('type', type);
    payload.append('title', formData.title);
    payload.append('subtitle', formData.subtitle);
    payload.append('description', formData.description);
    if (!isColleges && !isStats) {
      payload.append('category', formData.category);
    }
    payload.append('sortOrder', String(formData.sortOrder || 0));
    if (isProjects) {
      payload.append('link', formData.link);
      payload.append('meta', JSON.stringify({
        batch: formData.batch,
        interns: formData.interns,
        cta: formData.cta || 'Case Study',
      }));
    } else if (isGallery) {
      payload.append('meta', JSON.stringify({ batch: formData.subtitle }));
    } else if (hasSlugAndDetail) {
      payload.append('link', formData.slug.trim());
      const featureList = formData.features
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      const meta = { iconKey: formData.iconKey, longDesc: formData.longDesc, features: featureList };
      if (isProducts) meta.idealFor = formData.idealFor;
      payload.append('meta', JSON.stringify(meta));
    } else if (isDigitalServices) {
      payload.append('meta', JSON.stringify({ iconKey: formData.iconKey }));
    } else if (isBlog) {
      payload.append('link', formData.slug.trim());
      payload.append('meta', JSON.stringify({ content: formData.content }));
    } else if (!isReviews && !isColleges && !isStats) {
      payload.append('meta', '{}');
    }
    if (formData.image) payload.append('image', formData.image);
    return payload;
  };

  const createMutation = useMutation({
    mutationFn: async () => {
      if (isReviews) {
        const words = formData.description.trim().split(/\s+/).filter(Boolean).length;
        if (words > 70) {
          throw new Error('Review message must be 70 words or fewer');
        }
      }
      if ((hasSlugAndDetail || isBlog) && !formData.slug.trim()) {
        throw new Error('Slug is required (used for the page URL)');
      }
      const res = await fetch(`${config.apiBaseUrl}/cms`, { method: 'POST', body: buildPayload() });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || 'Failed to create item');
      return result;
    },
    onSuccess: () => {
      toast.success(`${ui.heading} item created`);
      queryClient.invalidateQueries({ queryKey: ['cms', type] });
      setFormData(emptyForm);
    },
    onError: (error) => toast.error(error.message || 'Failed to create item'),
  });

  const updateMutation = useMutation({
    mutationFn: async () => {
      if (!editingId) throw new Error('No item selected for update');
      if ((hasSlugAndDetail || isBlog) && !formData.slug.trim()) {
        throw new Error('Slug is required (used for the page URL)');
      }
      const res = await fetch(`${config.apiBaseUrl}/cms/${editingId}`, { method: 'PUT', body: buildPayload() });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || 'Failed to update item');
      return result;
    },
    onSuccess: () => {
      toast.success(`${ui.heading} item updated`);
      queryClient.invalidateQueries({ queryKey: ['cms', type] });
      setEditingId(null);
      setFormData(emptyForm);
    },
    onError: (error) => toast.error(error.message || 'Failed to update item'),
  });

  const deleteMutation = useMutation({
    mutationFn: async (id) => {
      if (!id) throw new Error('Missing project id for delete');
      const res = await fetch(`${config.apiBaseUrl}/cms/${id}`, { method: 'DELETE' });
      const result = await res.json();
      if (!res.ok) throw new Error(result?.message || 'Failed to delete');
      return result;
    },
    onSuccess: (result) => {
      toast.success(result?.message || 'Item deleted');
      queryClient.invalidateQueries({ queryKey: ['cms', type] });
    },
    onError: (error) => toast.error(error?.message || 'Failed to delete item'),
  });

  const startEdit = (record) => {
    const id = record?._id || record?.id;
    if (!id) {
      toast.error('Unable to edit: missing record id');
      return;
    }
    setEditingId(id);
    setFormData({
      ...emptyForm,
      title: record.title || '',
      subtitle: record.subtitle || '',
      description: record.description || '',
      link: record.link || '',
      category: record.category || '',
      sortOrder: record.sortOrder || 0,
      batch: record?.meta?.batch || '',
      interns: record?.meta?.interns || '',
      cta: record?.meta?.cta || 'Case Study',
      slug: record.link || '',
      iconKey: record?.meta?.iconKey || '',
      longDesc: record?.meta?.longDesc || '',
      features: Array.isArray(record?.meta?.features) ? record.meta.features.join('\n') : '',
      idealFor: record?.meta?.idealFor || '',
      content: record?.meta?.content || '',
    });
  };

  const columns = useMemo(() => {
    const base = [
      { title: ui.title, dataIndex: 'title' },
      { title: ui.subtitle, dataIndex: 'subtitle' },
    ];
    if (isReviews) {
      base.push({ title: ui.category, dataIndex: 'category' });
      base.push({ title: 'Review Message', dataIndex: 'description', render: (text) => <span>{text?.slice(0, 120)}</span> });
    } else if (isProjects) {
      base.push({ title: 'Description', dataIndex: 'description', render: (text) => <span>{text?.slice(0, 100)}</span> });
      base.push({ title: 'Category', dataIndex: 'category', render: (value) => value || '-' });
      base.push({ title: 'CTA Link', dataIndex: 'link', render: (value) => value || '-' });
      base.push({ title: 'Batch/Team', render: (_, record) => record?.meta?.batch || '-' });
      base.push({ title: 'Interns', render: (_, record) => record?.meta?.interns || '-' });
      base.push({ title: 'CTA Label', render: (_, record) => record?.meta?.cta || 'Case Study' });
    } else if (isGallery) {
      base.push({ title: 'Caption', dataIndex: 'description', render: (text) => <span>{text?.slice(0, 100)}</span> });
      base.push({ title: 'Category', dataIndex: 'category', render: (value) => value || '-' });
    } else if (hasSlugAndDetail) {
      base.push({ title: 'Slug', dataIndex: 'link', render: (value) => value || '-' });
      base.push({ title: isProducts ? 'Industry' : 'Category', dataIndex: 'category', render: (value) => value || '-' });
      base.push({ title: 'Icon', render: (_, record) => record?.meta?.iconKey || '-' });
      base.push({ title: 'Features', render: (_, record) => (record?.meta?.features || []).length });
    } else if (isDigitalServices) {
      base.push({ title: 'Description', dataIndex: 'description', render: (text) => <span>{text?.slice(0, 100)}</span> });
      base.push({ title: 'Icon', render: (_, record) => record?.meta?.iconKey || '-' });
    } else if (isBlog) {
      base.push({ title: 'Slug', dataIndex: 'link', render: (value) => value || '-' });
      base.push({ title: 'Tag', dataIndex: 'category', render: (value) => value || '-' });
      base.push({ title: 'Excerpt', dataIndex: 'description', render: (text) => <span>{text?.slice(0, 100)}</span> });
    }
    if (!isStats) {
      base.push({ title: 'Image', dataIndex: 'image', render: (image) => image ? <img src={`${config.serverBaseUrl}${image}`} alt="item" style={{ width: 40, height: 40, objectFit: 'cover', borderRadius: isReviews ? 999 : 8 }} /> : '-' });
    }
    base.push({
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <div className="d-flex gap-2">
          <button type="button" className="btn btn-sm btn-info" onClick={() => startEdit(record)}>
            Edit
          </button>
          <button
            type="button"
            className="btn btn-sm btn-danger"
            disabled={deleteMutation.isPending}
            onClick={() => {
              const id = record?._id || record?.id;
              if (!id) {
                toast.error('Unable to delete: missing record id');
                return;
              }
              if (window.confirm('Are you sure you want to delete this item?')) {
                deleteMutation.mutate(id);
              }
            }}
          >
            {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      ),
    });
    return base;
  }, [ui, deleteMutation, isReviews, isProjects, isStats, isGallery, hasSlugAndDetail, isDigitalServices, isProducts, isBlog]);

  return (
    <>
      <Header />
      <Sidebar />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <ul className="breadcrumb">
              <li className="breadcrumb-item"><Link to="#">CMS</Link></li>
              <li className="breadcrumb-item"><FeatherIcon icon="chevron-right" /></li>
              <li className="breadcrumb-item active">{ui.heading}</li>
            </ul>
          </div>

          <div className="card mb-4"><div className="card-body">
            <h4 className="mb-3">{editingId ? `Edit ${ui.heading} Item` : `Add ${ui.heading} Item`}</h4>
            <div className="row g-3">
              <div className="col-md-6"><input className="form-control" placeholder={ui.title} value={formData.title} onChange={(e) => setFormData((s) => ({ ...s, title: e.target.value }))} /></div>
              <div className="col-md-6"><input className="form-control" placeholder={ui.subtitle} value={formData.subtitle} onChange={(e) => setFormData((s) => ({ ...s, subtitle: e.target.value }))} /></div>

              {isReviews ? (
                <div className="col-md-6">
                  <select className="form-control" value={formData.category} onChange={(e) => setFormData((s) => ({ ...s, category: e.target.value }))}>
                    <option value="">Select Internship Domain</option>
                    {REVIEW_DOMAINS.map((domain) => <option key={domain} value={domain}>{domain}</option>)}
                  </select>
                </div>
              ) : (isProjects || isGallery || isServices || isProducts || isBlog) ? (
                <div className="col-md-6">
                  <input className="form-control" placeholder={ui.category} value={formData.category} onChange={(e) => setFormData((s) => ({ ...s, category: e.target.value }))} />
                </div>
              ) : null}

              {isProjects && <div className="col-md-6"><input className="form-control" placeholder="Project URL (View Project / Live Demo / Case Study)" value={formData.link} onChange={(e) => setFormData((s) => ({ ...s, link: e.target.value }))} /></div>}
              {!isProjects && !isGallery && !isColleges && !isStats && !isReviews && !isServices && !isProducts && !isDigitalServices && !isBlog && (
                <div className="col-md-6">
                  <input className="form-control" placeholder={ui.category} value={formData.category} onChange={(e) => setFormData((s) => ({ ...s, category: e.target.value }))} />
                </div>
              )}

              {isProjects && (
                <>
                  <div className="col-md-4"><input className="form-control" placeholder="Batch / Team Name" value={formData.batch} onChange={(e) => setFormData((s) => ({ ...s, batch: e.target.value }))} /></div>
                  <div className="col-md-4"><input className="form-control" placeholder="Intern Names (optional)" value={formData.interns} onChange={(e) => setFormData((s) => ({ ...s, interns: e.target.value }))} /></div>
                  <div className="col-md-4">
                    <select className="form-control" value={formData.cta} onChange={(e) => setFormData((s) => ({ ...s, cta: e.target.value }))}>
                      <option value="Case Study">Case Study</option>
                      <option value="View Project">View Project</option>
                      <option value="Live Demo">Live Demo</option>
                    </select>
                  </div>
                </>
              )}

              {hasSlugAndDetail && (
                <>
                  <div className="col-md-6">
                    <label className="mb-1 d-block">Slug (URL path, e.g. "custom-software-development")</label>
                    <input className="form-control" placeholder="url-slug" value={formData.slug} onChange={(e) => setFormData((s) => ({ ...s, slug: e.target.value.trim().toLowerCase().replace(/\s+/g, '-') }))} />
                  </div>
                  <div className="col-md-6">
                    <label className="mb-1 d-block">Icon</label>
                    <select className="form-control" value={formData.iconKey} onChange={(e) => setFormData((s) => ({ ...s, iconKey: e.target.value }))}>
                      <option value="">Select an icon</option>
                      {ICON_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                  </div>
                  {isProducts && (
                    <div className="col-12">
                      <label className="mb-1 d-block">Ideal For</label>
                      <input className="form-control" placeholder="e.g. Schools, coaching institutes, and multi-branch education groups." value={formData.idealFor} onChange={(e) => setFormData((s) => ({ ...s, idealFor: e.target.value }))} />
                    </div>
                  )}
                  <div className="col-12">
                    <label className="mb-1 d-block">Overview (detail page long description)</label>
                    <textarea className="form-control" rows={3} placeholder="Full description shown on the detail page" value={formData.longDesc} onChange={(e) => setFormData((s) => ({ ...s, longDesc: e.target.value }))} />
                  </div>
                  <div className="col-12">
                    <label className="mb-1 d-block">Features (one per line)</label>
                    <textarea className="form-control" rows={4} placeholder={'Feature one\nFeature two\nFeature three'} value={formData.features} onChange={(e) => setFormData((s) => ({ ...s, features: e.target.value }))} />
                  </div>
                </>
              )}

              {isDigitalServices && (
                <div className="col-md-6">
                  <label className="mb-1 d-block">Icon</label>
                  <select className="form-control" value={formData.iconKey} onChange={(e) => setFormData((s) => ({ ...s, iconKey: e.target.value }))}>
                    <option value="">Select an icon</option>
                    {ICON_OPTIONS.map((opt) => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                  </select>
                </div>
              )}

              {isBlog && (
                <>
                  <div className="col-md-6">
                    <label className="mb-1 d-block">Slug (URL path, e.g. "why-ai-adoption-matters")</label>
                    <input className="form-control" placeholder="url-slug" value={formData.slug} onChange={(e) => setFormData((s) => ({ ...s, slug: e.target.value.trim().toLowerCase().replace(/\s+/g, '-') }))} />
                  </div>
                  <div className="col-12">
                    <label className="mb-1 d-block">Full Post Content</label>
                    <textarea className="form-control" rows={10} placeholder="Write the full blog post here. Separate paragraphs with a blank line." value={formData.content} onChange={(e) => setFormData((s) => ({ ...s, content: e.target.value }))} />
                  </div>
                </>
              )}

              <div className="col-md-6"><input className="form-control" type="number" placeholder="Sort Order" value={formData.sortOrder} onChange={(e) => setFormData((s) => ({ ...s, sortOrder: e.target.value }))} /></div>
              {!isStats && <div className="col-md-6"><input className="form-control" type="file" accept="image/*" onChange={(e) => setFormData((s) => ({ ...s, image: e.target.files?.[0] || null }))} /></div>}
              <div className="col-12">
                {(isColleges || isStats) ? null : (
                  <>
                    <label className="mb-1 d-block">
                      {hasSlugAndDetail ? 'Short Description (used on listing cards)' : isDigitalServices ? 'Short Description' : isBlog ? 'Excerpt (used on listing cards)' : null}
                    </label>
                    <textarea className="form-control" rows={3} placeholder={isReviews ? 'Review Message (Max 70 words)' : isProjects ? 'Project Description (2-4 lines)' : isGallery ? 'Caption / event summary' : isBlog ? 'Short excerpt shown on the blog listing card' : hasSlugAndDetail ? 'Short description shown on listing cards' : 'Description / message'} value={formData.description} onChange={(e) => setFormData((s) => ({ ...s, description: e.target.value }))} />
                  </>
                )}
                {isReviews && (
                  <small className="text-muted">
                    {formData.description.trim() ? formData.description.trim().split(/\s+/).filter(Boolean).length : 0}/70 words
                  </small>
                )}
              </div>
              <div className="col-12 text-end d-flex justify-content-end gap-2">
                {editingId && <button type="button" className="btn btn-secondary" onClick={() => {
                  setEditingId(null);
                  setFormData(emptyForm);
                }}>Cancel</button>}
                <button type="button" className="btn btn-primary" onClick={() => (editingId ? updateMutation.mutate() : createMutation.mutate())}>
                  {(createMutation.isPending || updateMutation.isPending) ? 'Saving...' : (editingId ? 'Update Item' : 'Save Item')}
                </button>
              </div>
            </div>
          </div></div>

          <div className="card"><div className="card-body">
            <Table columns={columns} dataSource={data?.items || []} rowKey={(r) => r?._id || r?.id} loading={isLoading} />
          </div></div>
        </div>
      </div>
    </>
  );
};

export default CmsManager;
