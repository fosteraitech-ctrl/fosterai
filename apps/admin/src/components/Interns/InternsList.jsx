import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Table, Spin } from "antd";
import Header from '../Header';
import Sidebar from '../Sidebar';
import { pdficon4, pdficon2, pdficon, pdficon3, plusicon, refreshicon, searchnormal } from '../imagepath';
import { Link } from 'react-router-dom';
import FeatherIcon from "feather-icons-react";
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import moment from 'moment';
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

const InternsList = () => {
  const queryClient = useQueryClient();
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [downloadingIds, setDownloadingIds] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredData, setFilteredData] = useState([]);

  // Download PDF handler
  // ...existing code...

  // Download PDF handler
  const handleDownloadPDF = () => {
    if (!traineeData?.trainees?.length) {
      toast.error('No data to export');
      return;
    }

    // Create PDF in landscape orientation
    const doc = new jsPDF('landscape');

    // Add title (centered for landscape)
    doc.setFontSize(20);
    doc.setTextColor(41, 128, 185);
    doc.text('Intern List Report', 148, 25, { align: 'center' }); // 148 is center of landscape page (297/2)

    // Add date (centered below title)
    doc.setFontSize(12);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 148, 35, { align: 'center' });

    // Add horizontal line
    doc.setLineWidth(0.5);
    doc.setDrawColor(41, 128, 185);
    doc.line(20, 40, 277, 40); // Extended line for landscape width

    // Prepare table data with more columns for landscape layout
    const tableColumn = [
      'S.No.',
      'Name',
      'Intern ID',
      'Added By',
      'Email Address',
      'Phone Number',
      'Start Date',
      'End Date',
    ];

    const tableRows = traineeData.trainees.map((trainee, index) => [
      (index + 1).toString(), // Serial number
      trainee.fullName || 'N/A',
      trainee._id ? trainee._id : 'N/A', // Shortened ID
      trainee.role || 'N/A',
      trainee.emailAddress || 'N/A',
      trainee.phoneNumber || 'N/A',
      trainee.StartDate ? moment(trainee.StartDate).format('DD-MM-YYYY') : 'N/A',
      trainee.EndDate ? moment(trainee.EndDate).format('DD-MM-YYYY') : 'N/A',
      trainee.StartDate && trainee.EndDate
        ? moment(trainee.EndDate).diff(moment(trainee.StartDate), 'days') + ' days'
        : 'N/A'
    ]);

    // Add table using autoTable with landscape-optimized settings
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 50,
      theme: 'striped',
      headStyles: {
        fillColor: [41, 128, 185],
        textColor: 255,
        fontSize: 10,
        fontStyle: 'bold',
        halign: 'left'
      },
      bodyStyles: {
        fontSize: 9,
        halign: 'left'
      },
      alternateRowStyles: {
        fillColor: [245, 245, 245]
      },
      columnStyles: {
        0: { cellWidth: 15 }, // S.No.
        1: { cellWidth: 40 }, // Name
        2: { cellWidth: 50 }, // Intern ID
        3: { cellWidth: 23 }, // Added By
        4: { cellWidth: 48 }, // Email
        5: { cellWidth: 30 }, // Phone
        6: { cellWidth: 25 }, // Start Date
        7: { cellWidth: 25 }, // End Date
      },
      margin: {
        top: 50,
        left: 20,
        right: 20
      },
      styles: {
        overflow: 'linebreak',
        cellWidth: 'wrap'
      },
      // Add page break handling for large datasets
      didDrawPage: function (data) {
        // Add page number at bottom center
        const pageCount = doc.internal.getNumberOfPages();
        const pageSize = doc.internal.pageSize;
        const pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight();

        doc.setFontSize(10);
        doc.setTextColor(128, 128, 128);
        doc.text(
          `Page ${data.pageNumber} of ${pageCount}`,
          148,
          pageHeight - 15,
          { align: 'center' }
        );

        // Add footer line
        doc.setLineWidth(0.3);
        doc.setDrawColor(200, 200, 200);
        doc.line(20, pageHeight - 20, 277, pageHeight - 20);
      }
    });

    // Add summary information
    const finalY = doc.lastAutoTable.finalY || 50;

    doc.setFontSize(12);
    doc.setTextColor(41, 128, 185);
    doc.text('Summary:', 20, finalY + 20);

    doc.setFontSize(10);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total Interns: ${traineeData.trainees.length}`, 20, finalY + 30);
    doc.text(`Active Interns: ${traineeData.trainees.filter(t => t.EndDate > new Date()).length}`, 20, finalY + 40);
    doc.text(`Report Generated: ${new Date().toLocaleString()}`, 20, finalY + 50);

    // Save the PDF with landscape indication in filename
    doc.save(`intern-list-landscape-${new Date().toISOString().split('T')[0]}.pdf`);
    toast.success('Landscape PDF downloaded successfully!');
  };

  const handleDownloadIndividualPDF = async (intern) => {
    const internId = intern._id;

    // Set loading state
    setDownloadingIds(prev => new Set(prev).add(internId));

    try {
      const doc = new jsPDF();

      // Add header
      doc.setFontSize(20);
      doc.setTextColor(41, 128, 185);
      doc.text('INTERN DETAILS FORM', 105, 25, { align: 'center' });

      // Add horizontal line
      doc.setLineWidth(0.5);
      doc.setDrawColor(41, 128, 185);
      doc.line(20, 30, 190, 30);

      // Add intern photo
      try {
        if (intern.photo) {
          const photoUrl = `${config.staffServerBaseUrl}/${intern.photo}`;

          // Create a promise to load the image
          const loadImage = (url) => {
            return new Promise((resolve, reject) => {
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.onload = () => resolve(img);
              img.onerror = () => reject(new Error('Failed to load image'));
              img.src = url;
            });
          };

          try {
            const img = await loadImage(photoUrl);

            // Create a canvas to convert image to base64
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            const imgData = canvas.toDataURL('image/jpeg', 0.7);

            // Add the image to PDF
            doc.addImage(imgData, 'JPEG', 150, 50, 30, 30);

          } catch (imageError) {
            console.warn('Could not load intern photo:', imageError);
            // Add photo placeholder with text
            doc.setFontSize(10);
            doc.setTextColor(128, 128, 128);
            doc.text('Photo:', 150, 45);
            doc.rect(150, 50, 30, 30);
            doc.text('Photo not', 152, 62);
            doc.text('available', 152, 68);
          }
        } else {
          // Add photo placeholder
          doc.setFontSize(10);
          doc.setTextColor(128, 128, 128);
          doc.text('Photo:', 150, 45);
          doc.rect(150, 50, 30, 30);
          doc.text('No photo', 152, 62);
          doc.text('uploaded', 152, 68);
        }
      } catch (error) {
        console.warn('Error handling photo:', error);
        // Fallback placeholder
        doc.setFontSize(10);
        doc.setTextColor(128, 128, 128);
        doc.text('Photo:', 150, 45);
        doc.rect(150, 50, 30, 30);
      }

      // Personal Information Section
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      doc.text('PERSONAL INFORMATION', 20, 45); doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);

      let yPos = 55;
      const lineHeight = 8;

      // Personal details
      doc.text(`Full Name: ${intern.fullName || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Intern ID: ${intern._id || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Email Address: ${intern.emailAddress || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Phone Number: ${intern.phoneNumber || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Date of Birth: ${intern.dateOfBirth ? moment(intern.dateOfBirth).format('DD-MM-YYYY') : 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Gender: ${intern.gender || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Address: ${intern.address || 'N/A'}`, 20, yPos);
      yPos += lineHeight * 2;

      // Academic Information Section
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      doc.text('ACADEMIC INFORMATION', 20, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text(`Education: ${intern.education || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Institution: ${intern.institution || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Field of Study: ${intern.fieldOfStudy || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`GPA/Percentage: ${intern.gpa || 'N/A'}`, 20, yPos);
      yPos += lineHeight * 2;

      // Internship Information Section
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      doc.text('INTERNSHIP INFORMATION', 20, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text(`Role/Position: ${intern.role || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Department: ${intern.department || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Start Date: ${intern.StartDate ? moment(intern.StartDate).format('DD-MM-YYYY') : 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`End Date: ${intern.EndDate ? moment(intern.EndDate).format('DD-MM-YYYY') : 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Duration: ${intern.duration || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Supervisor: ${intern.supervisor || 'N/A'}`, 20, yPos);
      yPos += lineHeight * 2;

      // Emergency Contact Section
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      doc.text('EMERGENCY CONTACT', 20, yPos);
      yPos += 10;

      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text(`Emergency Contact Name: ${intern.emergencyContactName || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Emergency Contact Phone: ${intern.emergencyContactPhone || 'N/A'}`, 20, yPos);
      yPos += lineHeight;
      doc.text(`Relationship: ${intern.emergencyContactRelation || 'N/A'}`, 20, yPos);
      yPos += lineHeight * 2;

      // Footer
      doc.setFontSize(10);
      doc.setTextColor(128, 128, 128);
      doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, yPos);

      // Add footer line
      doc.setLineWidth(0.3);
      doc.setDrawColor(200, 200, 200);
      doc.line(20, yPos + 5, 190, yPos + 5);

      // Create a clean filename using intern's name
      const sanitizedName = intern.fullName
        ? intern.fullName.replace(/[^a-zA-Z0-9\s]/g, '').replace(/\s+/g, '-')
        : `intern-${intern._id}`;

      // Save the PDF with intern's name
      doc.save(`${sanitizedName}-Details.pdf`);
      toast.success(`${intern.fullName || 'Intern'}'s details downloaded successfully!`);

    } catch (error) {
      console.error('Error generating PDF:', error);
      toast.error('Failed to generate PDF. Please try again.');
    } finally {
      // Remove loading state
      setDownloadingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(internId);
        return newSet;
      });
    }
  };

  const { data: traineeData, isLoading: isLoadingTrainee, isError: isErrorTrainee, error: traineeError } = useQuery({
    queryKey: ['trainees'],
    queryFn: fetchTrainees,
  });

  // Filter data based on search term
  React.useEffect(() => {
    if (!traineeData?.trainees) {
      setFilteredData([]);
      return;
    }

    if (!searchTerm.trim()) {
      setFilteredData(traineeData.trainees);
      return;
    }

    const filtered = traineeData.trainees.filter(trainee => {
      const searchLower = searchTerm.toLowerCase();
      return (
        trainee.fullName?.toLowerCase().includes(searchLower) ||
        trainee.emailAddress?.toLowerCase().includes(searchLower) ||
        trainee.phoneNumber?.toLowerCase().includes(searchLower) ||
        trainee._id?.toLowerCase().includes(searchLower) ||
        trainee.role?.toLowerCase().includes(searchLower)
      );
    });

    setFilteredData(filtered);
  }, [traineeData, searchTerm]);

  // Handle search input change
  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  // Handle search form submit
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    // Search is handled by useEffect, so just prevent form submission
  };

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



  // Handle loading state
  if (isLoadingTrainee) {
    return (
      <div className="loader">
        <Spin />
      </div>
    );
  }

  // Handle error state with detailed message
  if (isErrorTrainee) {
    console.error('Error fetching trainee data:', traineeError);
    return (
      <div className="loader">
        <p className="text-danger mb-0">
          {traineeError?.message || 'Failed to load intern data.'}
        </p>
      </div>
    );
  }


  const columns = [
    {
      title: "Intern Name",
      dataIndex: "fullName",
      sorter: (a, b) => a.fullName.length - b.fullName.length,
      render: (text, record) => (
        <h2 className="profile-image">
          <div className="avatar avatar-sm me-2">
            <img
              className="avatar-img rounded-circle"
              src={`${config.serverBaseUrl}/${record.photo}`}
              alt="#"
            />
          </div>
          <Link to="#">{record.fullName}</Link>
        </h2>
      )
    },
    {
      title: "Intern ID",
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
      title: "Temporary Password",
      dataIndex: "temporaryPassword",
      render: (text, record) => record.temporaryPassword || 'Password changed / not issued',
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
      sorter: (a, b) => new Date(a.StartDate) - new Date(b.StartDate),
      render: (text, record) => moment(record.StartDate).format('DD-MM-YYYY'),
    },
    {
      title: "End Date",
      dataIndex: "EndDate",
      sorter: (a, b) => new Date(a.EndDate) - new Date(b.EndDate),
      render: (text, record) => moment(record.EndDate).format('DD-MM-YYYY'),
    },
    {
      title: "Details",
      dataIndex: "Details",
      render: (text, record) => (
        <Link to={`/studentdetails/${record._id}`} className="btn btn-primary">
          Details
        </Link>
      )
    },
    {
      title: "Download",
      dataIndex: "Download",
      render: (text, record) => (
        <button
          className="btn btn-outline-success btn-sm"
          onClick={() => handleDownloadIndividualPDF(record)}
          title="Download PDF Form"
          disabled={downloadingIds.has(record._id)}
        >
          {downloadingIds.has(record._id) ? (
            <div className="spinner-border spinner-border-sm" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          ) : (
            <p className='m-0'>Download</p>
          )}
        </button>
      )
    },
    {
      title: "Option",
      dataIndex: "FIELD8",
      render: (text, record) => (
        <div className="text-end">
          <div className="dropdown dropdown-action">
            <div
              className="action-icon dropdown-toggle"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="fas fa-ellipsis-v" />
            </div>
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
                    <Link to="#">Intern</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <i className="feather-chevron-right">
                      <FeatherIcon icon="chevron-right" />
                    </i>
                  </li>
                  <li className="breadcrumb-item active">Intern List</li>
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
                          <h3>Intern List</h3>
                          <div className="doctor-search-blk">
                            <div className="top-nav-search table-search-blk">
                              <form onSubmit={handleSearchSubmit}>
                                <input
                                  type="text"
                                  className="form-control"
                                  placeholder="Search by name, email, phone, ID, or role..."
                                  value={searchTerm}
                                  onChange={handleSearchChange}
                                />
                                <button type="submit" className="btn">
                                  <img
                                    src={searchnormal}
                                    alt="Search"
                                  />
                                </button>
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
                      <div className="col-auto text-end float-end ms-auto">
                        <button
                          className="btn me-2 border-none"
                          onClick={handleDownloadPDF}
                          disabled={!traineeData?.trainees?.length}
                        >
                          <img src={pdficon} alt="download pdf" />
                        </button>
                      </div>
                    </div>
                  </div>
                  {/* /Table Header */}
                  <div className="table-responsive doctor-list">
                    {filteredData?.length > 0 ? (
                      <Table
                        pagination={{
                          showTotal: (total, range) =>
                            `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                        }}
                        columns={columns}
                        dataSource={filteredData}
                        rowKey={(record) => record._id}
                      />
                    ) : searchTerm ? (
                      <div className="text-center py-4">
                        <p>No results found for "{searchTerm}"</p>
                        <button
                          className="btn btn-outline-primary"
                          onClick={() => setSearchTerm('')}
                        >
                          Clear search
                        </button>
                      </div>
                    ) : traineeData?.trainees?.length === 0 ? (
                      <div className="text-center py-4">No data available</div>
                    ) : null}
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

export default InternsList;
