/* eslint-disable react/jsx-no-duplicate-props */
/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { CircularProgress } from '@mui/material';
import Header from "../Header";
import Sidebar from "../Sidebar";
import { Link as RouterLink } from "react-router-dom";
import FeatherIcon from "feather-icons-react";
import { toast } from 'sonner';
import {
    Card,
    Descriptions,
    Tag,
    Typography,
    Row,
    Col,
    Avatar,
    Timeline,
    Space,
} from "antd";
import {
    MailOutlined,
    PhoneOutlined,
    HomeOutlined,
    LinkedinOutlined,
    InstagramOutlined,
} from "@ant-design/icons";
import config from "../../services/apiConfig";


const { Title, Text, Link } = Typography;


const StudentDetails = () => {

    const { id } = useParams();
    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    const [loading, setLoading] = useState(true);
    const [data, setData] = useState({
        trainee: {
            fullName: "",
            dateOfBirth: "",
            gender: "",
            emailAddress: "",
            phoneNumber: "",
            address: "",
            educationLevel: "",
            collageName: "",
            coursesInterested: [],
            trainee_linkedin_url: "",
            trainee_instagram_url: "",
            photo: "",
            CertificateNumber: "",
            StartDate: "",
            EndDate: "",
            FatherName: "",
            InternsTechnology: "",
            role: "",
            applyDate: "",
            temporaryPassword: "",
        }
    });

    useEffect(() => {
        if (!id) {
            console.error("ID is undefined. Cannot fetch trainee data.");
            toast.error("ID is undefined. Cannot fetch trainee data.");
            return;
        }

        // Fetch trainee data by ID
        const fetchTraineeData = async () => {
            try {
                const response = await fetch(`${config.apiBaseUrl}/trainee/${id}`);
                const data = await response.json();
                console.log('Fetched trainee data:', data);
                if (!data || !data.trainee) {
                    console.error("Invalid data structure:", data);
                    toast.error("Invalid data structure received from server.");
                    return;
                }

                setData(data);
                // if (!response.ok) {
                //     throw new Error(data.message || 'Error fetching trainee by ID');
                // }
                // Object.keys(data.trainee).forEach((key) => {
                //     setValue(key, data.trainee[key]);
                // });

                setLoading(false);
            } catch (error) {
                console.error('Failed to load trainee data:', error);
                toast.error('Failed to load trainee data');
            }
        };

        fetchTraineeData();
    }, [id, setValue]);

    // const onSubmit = async (formData) => {
    //     try {
    //         const data = new FormData();

    //         Object.keys(formData).forEach(key => {
    //             if (key === 'photo') {
    //                 data.append(key, formData[key][0]);
    //             } else {
    //                 data.append(key, formData[key]);
    //             }


    //         });

    //         const response = await fetch(`${config.apiBaseUrl}/trainee/${id}`, {
    //             method: 'PUT',
    //             body: data,
    //         });

    //         if (!response.ok) {
    //             const errorData = await response.json();
    //             console.error('Server Error Response:', errorData);
    //             throw new Error(errorData.message || 'Failed to update trainee');
    //         }


    //         toast.success('Trainee updated successfully!');
    //         navigate('/internslist');
    //     } catch (error) {
    //         if (error instanceof Error) {
    //             toast.error(`${error.message}`);
    //         } else {
    //             toast.error('Unexpected error occurred');
    //         }

    //     }
    // };

    if (loading) {
        return <div className="loader"><CircularProgress /></div>;
    }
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
                                    <li className="breadcrumb-item"><RouterLink to="/internslist">Interns</RouterLink></li>
                                    <li className="breadcrumb-item">
                                        <FeatherIcon icon="chevron-right" />
                                    </li>
                                    <li className="breadcrumb-item active">Intern Details</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <Row gutter={[24, 24]} >
                        {/* Profile Card */}
                        <Col xs={24} md={8}>
                            <Card bordered>
                                <Space direction="vertical" align="center" style={{ width: "100%" }}>
                                    <Avatar size={100} src={`${config.serverBaseUrl}/${data.trainee.photo}`} />
                                    <Title level={2} style={{ marginBottom: 7 }}>{data.trainee.fullName}</Title>
                                    <Text type="warning">{data.trainee.role}</Text>
                                    <Text>
                                        <MailOutlined /> {data.trainee.emailAddress}
                                    </Text>
                                    <Text>
                                        <PhoneOutlined /> {data.trainee.phoneNumber}
                                    </Text>
                                    <Text>
                                        <HomeOutlined /> {data.trainee.address}
                                    </Text>
                                </Space>
                            </Card>
                        </Col>

                        {/* Descriptions */}
                        <Col xs={24} md={16} span={24}>
                            <Card title="Trainee Details" bordered>
                                <Descriptions column={2} bordered size="small">
                                    <Descriptions.Item label="DOB">{data.trainee.dateOfBirth}</Descriptions.Item>
                                    <Descriptions.Item label="Gender">{data.trainee.gender}</Descriptions.Item>
                                    <Descriptions.Item label="Father's Name">{data.trainee.FatherName}</Descriptions.Item>
                                    <Descriptions.Item label="Education">{data.trainee.educationLevel}</Descriptions.Item>
                                    <Descriptions.Item label="College">{data.trainee.collageName}</Descriptions.Item>
                                    <Descriptions.Item label="Certificate No">{data.trainee.CertificateNumber}</Descriptions.Item>
                                    <Descriptions.Item label="Technology">{data.trainee.InternsTechnology}</Descriptions.Item>
                                    <Descriptions.Item label="Apply Date">{data.trainee.applyDate}</Descriptions.Item>
                                    <Descriptions.Item label="Temporary Password">
                                        {data.trainee.temporaryPassword || 'Password already changed / not issued'}
                                    </Descriptions.Item>
                                </Descriptions>

                            </Card>
                            <Card title="Courses Interested" bordered style={{ width: "100%", marginTop: "20px" }}>
                                <Space>
                                    {data.trainee.coursesInterested.map((course, idx) => (
                                        <Tag color="geekblue" key={idx}>
                                            {course}
                                        </Tag>
                                    ))}
                                </Space>
                            </Card>
                            <Card title="Social Links" bordered style={{ width: "100%", marginTop: "20px" }}>

                                <Link href={data.trainee.trainee_linkedin_url} target="_blank">
                                    <LinkedinOutlined /> LinkedIn
                                </Link>
                                <Link href={data.trainee.trainee_instagram_url} target="_blank">
                                    <InstagramOutlined /> Instagram
                                </Link>
                            </Card>
                        </Col>
                        {/* Internship Timeline */}
                        <Col span={24}>
                            <Card title="Internship Timeline">
                                <Timeline>
                                    <Timeline.Item color="green">Applied: {data.trainee.applyDate}</Timeline.Item>
                                    <Timeline.Item color="blue">Started: {data.trainee.StartDate}</Timeline.Item>
                                    <Timeline.Item color="gray">Ended: {data.trainee.EndDate}</Timeline.Item>
                                </Timeline>
                            </Card>
                        </Col>
                    </Row>

                </div>
            </div>
        </>
    );
};

export default StudentDetails;
