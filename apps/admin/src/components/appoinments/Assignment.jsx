import React, { useState } from "react";
import {
  Steps,
  Upload,
  Card,
  Typography,
  message,
  Space,
  Button,
  Descriptions,
} from "antd";
import {
  UploadOutlined,
  DownloadOutlined,
  CheckCircleOutlined,
  LoadingOutlined,
} from "@ant-design/icons";
import config from "../../services/apiConfig"
import { Link, useParams } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { toast } from 'sonner';



const { Title } = Typography;

const Assignment = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const mutation2 = useMutation({
    mutationKey: ['completeassignment'],
    mutationFn: async (payload) => {
      console.log(payload)
      const response = await fetch(`${config.apiBaseUrl}/completeassignment`, {
        method: "POST",
        body: payload,
      });
      console.log(response.status)
      if (!response.ok) {
        throw new Error("Failed to add course");
      }
      const jsonResponse = await response.json();
      return jsonResponse;
    },
    onError: (error) => {
      toast.error('Failed to add course');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Course Added successfully');
      console.log("Course added successfully");
    },
  });
  const mutation = useMutation({
    mutationKey: ['downloadassignment'],
    mutationFn: async (payload) => {
      console.log(payload)
      const response = await fetch(`${config.apiBaseUrl}/downloadassignment`, {
        method: "POST",
        body: payload,
      });
      if (!response.ok) {
        throw new Error("Failed to add course");
      }
      const jsonResponse = await response.json();

      return jsonResponse;
    },
    onError: (error) => {
      toast.error('Failed to add course');
      console.error("Error:", error);
    },
    onSuccess: () => {
      toast.success('Course Added successfully');
      console.log("Course added successfully");
    },
  });

  const fetchAssignment = async (userID, courseId) => {
    const response = await fetch(`${config.apiBaseUrl}/assignment/${userID}/${courseId}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error('Failed to fetch courses');
    }
    return data;
  };
  const userID = "683ebbbeb1e94f8df59a2f67"
  const { courseId } = useParams();
  const [fileList, setFileList] = useState([]);
  const [currentStep, setCurrentStep] = useState(0);

  const { data: assignmentData, isLoading: assignedCourseLoading, error: assignedCourseError } = useQuery({
    queryKey: ['assignment', userID, courseId],
    queryFn: () => fetchAssignment(userID, courseId),
  });


  const handleDownload = () => {
    if (currentStep < 1) setCurrentStep(1);

    if (!userID || !courseId) {
      console.error("Missing userID or courseId");
      return;
    }

    const payload = {
      traineeId: userID,
      courseId: courseId,
      due_date: new Date().toISOString(),
    };

    mutation.mutate(payload);
  };

  const uploadProps = {
    beforeUpload: (file) => {
      setFileList([file]);
      return false;
    },
    onRemove: () => {
      setFileList([]);
    },
    fileList,
  };

  const handleUpload = async (data) => {
    // if (fileList.length === 0) {
    //   message.warning("Please select a file to upload.");
    //   return;
    // }

    const formData = new FormData();
    formData.append("assign_pdf", data.assign_pdf[0]);
    formData.append("assign_name", "testfile");
    formData.append("courseId", courseId);
    formData.append("traineeId", userID);

    for (let i of formData.entries()) {
      console.log(i[0] + ":" + i[1])
    }

    mutation2.mutate(formData);
    message.success("Assignment uploaded!");
    if (currentStep < 2) setCurrentStep(2);

    setTimeout(() => {
      setCurrentStep(3);
      message.info("Assignment under review...");

      setTimeout(() => {
        setCurrentStep(4);
        message.success("Assignment marked as completed!");
      }, 2000);
    }, 1500);
  };
  const borderedItems = [
    {
      key: '1',
      label: 'File Name ',

      children: assignmentData?.assignment?.assign_name,
    },
    {
      key: '2',
      label: 'Pdf Name ',
      children: assignmentData?.assignment?.assign_pdf?.slice(12),
    },
    {
      key: '3',
      label: 'Status',
      children: assignmentData?.assignment?.status,
    },
    {
      key: '4',
      label: 'Due Date',
      children: assignmentData?.assignment?.due_date?.slice(0, 10),
    },
    {
      key: '5',
      label: 'Submited Date',
      children: assignmentData?.assignment?.submit_date?.slice(0, 10),
    },
  ];

  const stepItems = [
    {
      title: "Download Assignment",
      description: "Click to download the assignment file.",
      icon: currentStep > 0 ? <CheckCircleOutlined /> : undefined,
    },
    {
      title: "Upload Completed Assignment",
      description: "Upload the file you completed.",
      icon: currentStep > 1 ? <CheckCircleOutlined /> : undefined,
    },
    {
      title: "Under Review",
      description: "Teacher is reviewing your submission.",
      icon:
        currentStep === 3 ? (
          <LoadingOutlined />
        ) : currentStep > 3 ? (
          <CheckCircleOutlined />
        ) : undefined,
    },
    {
      title: "Completed",
      description: "Process finished successfully.",
      icon: currentStep === 4 ? <CheckCircleOutlined /> : undefined,
    },
  ];

  if (assignedCourseLoading) {
    return <div>Loading</div>
  }
  if (assignedCourseError) {
    return <div>Error</div>
  }
  return (
    (assignmentData?.assignment?.status === "pending" ?
      (< Card style={{ height: "100vh", padding: 20 }}>
        <Title level={3}>Assignment Progress</Title>
        <Steps
          direction="vertical"
          current={currentStep}
          style={{ marginBottom: 30 }}
          items={stepItems}
        />

        <Space direction="vertical" size="middle" style={{ width: "100%" }}>
          <Button
            type="dashed"
            icon={<DownloadOutlined />}
            href={assignmentData?.assignment?.fileUrl || "/sample-assignment.pdf"}
            download
            onClick={handleDownload}
          >
            Download Assignment
          </Button>

          {/* <Upload
          {...uploadProps}
          {...register("assign_pdf", { required: true })}
          >
            <Button icon={<UploadOutlined />}>Select File</Button>
          </Upload> */}
          <input
            id="assign_pdf"
            type="file"
            accept="application/pdf"
            {...register("assign_pdf", { required: true })}
            className="hide-input"
          />
          <label htmlFor="assign_pdf" className="upload">
            Choose File
          </label>

          <Button type="primary" onClick={handleSubmit(handleUpload)}>
            Upload Assignment
          </Button>
        </Space>
      </Card >) : (
        <Card style={{ height: "100vh", padding: 20 }} >
          <Title level={3}></Title>
          <div>
            <Descriptions
              bordered
              title="Assignment Submited"
              style={{ height: 50 }}
              size="middle"
              layout="horizontal"
              column={1}
              items={borderedItems}
            />
          </div>
        </Card >
      ))
  )
};

export default Assignment;
