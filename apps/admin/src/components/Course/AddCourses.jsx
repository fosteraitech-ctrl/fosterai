import React, { useState } from "react";
import Header from "../Header";
import Sidebar from "../Sidebar";
import FeatherIcon from "feather-icons-react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { toast } from 'sonner';
import config from '../../services/apiConfig';

// Configure these to match backend field names
const IMAGE_FIELD = 'course_image'; // e.g., 'image' | 'course_image'
const PDF_FIELD = 'course_syllabus'; // e.g., 'course_pdfs' | 'pdfs' | 'files' | 'documents' | 'course_syllabus'

const AddCourse = () => {
  const { register, handleSubmit, formState: { errors }, reset, watch } = useForm();
  const [selectedPDFs, setSelectedPDFs] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  // Watch the file inputs
  const watchPDFs = watch("course_pdfs");
  const watchImage = watch("course_image");

  // Handle drag events
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Handle drop
  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFiles = Array.from(e.dataTransfer.files);
      const pdfFiles = droppedFiles.filter(file => file.type === 'application/pdf');

      if (pdfFiles.length !== droppedFiles.length) {
        toast.error('Only PDF files are allowed');
        return;
      }

      setSelectedPDFs(prev => [...prev, ...pdfFiles]);

      // Update the file input
      const fileInput = document.getElementById('course_pdfs');
      const dt = new DataTransfer();
      [...selectedPDFs, ...pdfFiles].forEach(file => dt.items.add(file));
      fileInput.files = dt.files;
    }
  };

  // Handle PDF file selection
  const handlePDFSelection = (event) => {
    const files = Array.from(event.target.files);
    setSelectedPDFs(files);
  };

  // Handle image file selection
  const handleImageSelection = (event) => {
    const file = event.target.files[0];
    setSelectedImage(file);
  };

  // Remove a specific PDF file
  const removePDF = (indexToRemove) => {
    const updatedPDFs = selectedPDFs.filter((_, index) => index !== indexToRemove);
    setSelectedPDFs(updatedPDFs);

    // Update the file input
    const fileInput = document.getElementById('course_pdfs');
    const dt = new DataTransfer();
    updatedPDFs.forEach(file => dt.items.add(file));
    fileInput.files = dt.files;
  };

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Validate that all selected files are PDFs and <= 10MB each
  const validatePDFs = (fileList) => {
    if (!fileList || fileList.length === 0) return true; // optional field
    const filesArray = Array.from(fileList);

    // Check if all files are PDFs
    const allPDFs = filesArray.every((file) => file.type === 'application/pdf');
    if (!allPDFs) return "All files must be PDF format";

    // Check file sizes
    const validSizes = filesArray.every((file) => file.size <= 10 * 1024 * 1024);
    if (!validSizes) return "Each PDF file must be less than 10MB";

    return true;
  };

  const mutation = useMutation({
    mutationKey: ['addCourse'],
    mutationFn: async (formValues) => {
      const formData = new FormData();
      formData.append("course_name", formValues.course_name);
      formData.append("course_description", formValues.course_description);
      formData.append("course_duration", formValues.course_duration);
      formData.append("course_price", formValues.course_price);
      formData.append("course_category", formValues.course_category)
      formData.append("course_start_date", formValues.course_start_date);
      formData.append("course_status", formValues.course_status === "active" ? "active" : "inactive");
      if (formValues.course_image && formValues.course_image[0]) {
        formData.append(IMAGE_FIELD, formValues.course_image[0]);
      }
      if (formValues.course_pdfs && formValues.course_pdfs.length > 0) {
        Array.from(formValues.course_pdfs).forEach((file) => {
          formData.append(PDF_FIELD, file);
        });
      }


      try {
        const response = await fetch(`${config.apiBaseUrl}/add-course`, {
          method: "POST",
          body: formData,
        });
        console.log("Response:", response);
        if (!response.ok) {
          let errorMessage = `Failed to add course (HTTP ${response.status})`;
          try {
            const maybeJson = await response.json();
            if (maybeJson && (maybeJson.message || maybeJson.error)) {
              errorMessage = maybeJson.message || maybeJson.error;
            }
          } catch {
            try {
              const text = await response.text();
              if (text) errorMessage = text;
            } catch { }
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        console.log("Success:", result);
        return result;
      } catch (err) {
        console.error("Error:", err);
        throw err; // Re-throw to trigger onError
      }

      // const response = await fetch(`${config.apiBaseUrl}/course`, {
      //   method: "POST",
      //   body: formData,
      // });


    },
    onError: (error) => {
      toast.error(error instanceof Error ? error.message : 'Failed to add course');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Course added successfully');
      reset(); // Reset the form to its initial state
      setSelectedPDFs([]); // Reset selected PDFs
      setSelectedImage(null); // Reset selected image
    },
  });

  const onSubmit = (data) => {
    mutation.mutate(data);
  };

  return (
    <div>
      <style jsx>{`
        .selected-files-container {
          max-height: 300px;
          overflow-y: auto;
        }
        
        .selected-file-item {
          background-color: #f8f9fa;
          border: 1px solid #dee2e6 !important;
          transition: all 0.2s ease;
        }
        
        .selected-file-item:hover {
          background-color: #e9ecef;
          border-color: #adb5bd !important;
        }
        
        .upload {
          display: inline-flex !important;
          align-items: center;
          gap: 0.5rem;
        }
        
        .file-name {
          font-weight: 500;
          color: #495057;
        }
        
        .drag-drop-area {
          border: 2px dashed #dee2e6;
          border-radius: 8px;
          padding: 20px;
          text-align: center;
          background-color: #f8f9fa;
          transition: all 0.3s ease;
          margin-bottom: 10px;
        }
        
        .drag-drop-area.drag-active {
          border-color: #007bff;
          background-color: #e3f2fd;
          transform: scale(1.02);
        }
        
        .drag-drop-text {
          color: #6c757d;
          font-size: 14px;
        }
        
        .drag-drop-area:hover {
          border-color: #adb5bd;
          background-color: #e9ecef;
        }
      `}</style>
      <Header />
      <Sidebar
        id="menu-item4"
        id1="menu-items4"
        activeClassName="add-appoinment"
      />
      <div className="page-wrapper">
        <div className="content">
          <div className="page-header">
            <div className="row">
              <div className="col-sm-12">
                <ul className="breadcrumb">
                  <li className="breadcrumb-item">
                    <Link to="#">Programs</Link>
                  </li>
                  <li className="breadcrumb-item">
                    <FeatherIcon icon="chevron-right" />
                  </li>
                  <li className="breadcrumb-item active">Add Program</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-sm-12">
              <div className="card">
                <div className="card-body">
                  <form onSubmit={handleSubmit(onSubmit)}>
                    <div className="row">
                      <div className="col-12">
                        <div className="form-heading">
                          <h4>Internship Program Details</h4>
                        </div>
                      </div>

                      {/* Course Name */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Program Name</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register("course_name", { required: true })}
                          />
                          {errors.course_name && (
                            <p className="text-danger">Course name is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Description */}
                      <div className="col-12 col-sm-12">
                        <div className="form-group local-forms">
                          <label>Description</label>
                          <textarea
                            className="form-control"
                            rows={3}
                            {...register("course_description", { required: true })}
                          />
                          {errors.course_description && (
                            <p className="text-danger">Description is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Duration */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Duration (weeks/hours)</label>
                          <input
                            className="form-control"
                            type="number"
                            {...register("course_duration", { required: true })}
                          />
                          {errors.course_duration && (
                            <p className="text-danger">Duration is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Price */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Stipend/Price (optional)</label>
                          <input
                            className="form-control"
                            type="number"
                            step="0.01"
                            {...register("course_price", { required: true })}
                          />
                          {errors.course_price && (
                            <p className="text-danger">Price is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Start Date */}
                      <div className="col-12 col-md-6 col-xl-4">
                        <div className="form-group local-forms">
                          <label>Start Date</label>
                          <input
                            className="form-control"
                            type="date"
                            {...register("course_start_date", { required: true })}
                          />
                          {errors.course_start_date && (
                            <p className="text-danger">Start Date is required.</p>
                          )}
                        </div>
                      </div>


                      {/* Course Status */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Status</label>
                          <select
                            className="form-control"
                            {...register("course_status", { required: true })}
                          >
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                          </select>
                          {errors.course_status && (
                            <p className="text-danger">Status is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course Image */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-top-form">
                          <label className="local-top">Program Banner/Image<span className="login-danger">*</span></label>
                          <div className="settings-btn upload-files-avator">
                            <input
                              id="course_image"
                              type="file"
                              accept="image/png, image/jpeg, image/jpg"
                              {...register("course_image", { required: true })}
                              onChange={(e) => {
                                handleImageSelection(e);
                                register("course_image").onChange(e);
                              }}
                              className="hide-input"
                            />
                            <label htmlFor="course_image" className="upload">
                              <FeatherIcon icon="image" className="me-1" />
                              Choose Image
                            </label>
                          </div>
                          <small className="text-muted">Select PNG, JPEG, or JPG image</small>
                          {errors.course_image && (
                            <p className="text-danger">Image is required.</p>
                          )}

                          {/* Display selected image */}
                          {selectedImage && (
                            <div className="mt-3">
                              <div className="selected-file-item d-flex align-items-center p-2 border rounded">
                                <FeatherIcon icon="image" className="text-primary me-2" size={16} />
                                <div>
                                  <div className="file-name text-truncate" style={{ maxWidth: "200px" }}>
                                    {selectedImage.name}
                                  </div>
                                  <small className="text-muted">{formatFileSize(selectedImage.size)}</small>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      {/* Course Category */}
                      <div className="col-12 col-md-6 col-xl-6">
                        <div className="form-group local-forms">
                          <label>Technologies Covered</label>
                          <input
                            className="form-control"
                            type="text"
                            {...register("course_category", { required: true })}
                          />
                          {errors.course_category && (
                            <p className="text-danger">Technologies covered is required.</p>
                          )}
                        </div>
                      </div>

                      {/* Course PDFs (one or multiple) */}
                      <div className="col-12">
                        <div className="form-group local-top-form">
                          <label className="local-top">Program Syllabus/Resources PDFs</label>

                          {/* Drag and Drop Area */}
                          <div
                            className={`drag-drop-area ${dragActive ? 'drag-active' : ''}`}
                            onDragEnter={handleDrag}
                            onDragLeave={handleDrag}
                            onDragOver={handleDrag}
                            onDrop={handleDrop}
                          >
                            <div className="settings-btn upload-files-avator">
                              <input
                                id="course_pdfs"
                                type="file"
                                accept="application/pdf"
                                multiple
                                {...register("course_pdfs", {
                                  validate: (files) => validatePDFs(files),
                                })}
                                onChange={(e) => {
                                  handlePDFSelection(e);
                                  register("course_pdfs").onChange(e);
                                }}
                                className="hide-input"
                              />
                              <label htmlFor="course_pdfs" className="upload">
                                <FeatherIcon icon="upload" className="me-1" />
                                Choose PDF Files
                              </label>
                            </div>
                            <div className="drag-drop-text text-center mt-2">
                              <p className="mb-0">or drag and drop PDF files here</p>
                            </div>
                          </div>

                          <small className="text-muted">Select multiple PDF files for course syllabus (Max 10MB each)</small>
                          <div className="mt-2 text-muted">
                            Each uploaded PDF becomes one trackable learning item for the student. They can mark each item as completed from the student panel.
                          </div>
                          {errors.course_pdfs && (
                            <p className="text-danger">{errors.course_pdfs.message || "Invalid PDF selection."}</p>
                          )}

                          {/* Display selected PDF files */}
                          {selectedPDFs.length > 0 && (
                            <div className="mt-3">
                              <h6>Selected Files ({selectedPDFs.length}):</h6>
                              <div className="selected-files-container">
                                {selectedPDFs.map((file, index) => (
                                  <div key={index} className="selected-file-item d-flex align-items-center justify-content-between p-2 mb-2 border rounded">
                                    <div className="file-info d-flex align-items-center">
                                      <FeatherIcon icon="file-text" className="text-danger me-2" size={16} />
                                      <div>
                                        <div className="file-name text-truncate" style={{ maxWidth: "200px" }}>
                                          {file.name}
                                        </div>
                                        <small className="text-muted">{formatFileSize(file.size)}</small>
                                      </div>
                                    </div>
                                    <button
                                      type="button"
                                      className="btn btn-sm btn-outline-danger"
                                      onClick={() => removePDF(index)}
                                      title="Remove file"
                                    >
                                      <FeatherIcon icon="x" size={14} />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="col-12">
                        <div className="doctor-submit text-end">
                          <button
                            type="submit"
                            className="btn btn-primary submit-form me-2"
                            disabled={mutation.isLoading}
                          >
                            {mutation.isLoading ? (
                              <>
                                <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                Submitting...
                              </>
                            ) : (
                              <>
                                <FeatherIcon icon="save" className="me-1" size={16} />
                                Submit
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary cancel-form"
                            onClick={() => {
                              reset();
                              setSelectedPDFs([]);
                              setSelectedImage(null);
                            }}
                          >
                            <FeatherIcon icon="x" className="me-1" size={16} />
                            Cancel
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
    </div>
  );
};

export default AddCourse;
