import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthenticationService from '../auth/AuthenticationService';
import MyTextInput from './MyFormikComponents/MyTextInput';
import CourseDataService from '../api/CourseDataService';
import LogDataService from '../api/LogDataService';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';



const EditCourse = (props) => {
    const navigate = useNavigate();
    const { id } = useParams();

    const [course, setCourse] = useState({
        courseName: '',
        description: '',
        units: '',
    });

    useEffect(() => {
        CourseDataService.retrieveCourse(id)
            .then((response) => {
                setCourse(response.data);
            })
    }, [id]);


    const handleSubmit = (values) => {
        console.log("values", values);

        let createdCourse = {
            courseName: values.courseName,
            description: values.description,
            units: values.units,
            password: values.password,
            confirmPassword: values.confirmPassword,
        }

        let createdLog = {
            logType: 'add Course',
            dateCreated: new Date(),
        }

        console.log("Created Course", createdCourse)
        CourseDataService.createCourse(createdCourse)
            .then(() => {
                LogDataService.createLog(createdLog, "add Course");
            }
            ).then(() => {
                console.log("Log created")
                navigate(`/courses`)
            }
            )


    }

    return (
        <div className="min-vh-100 bg-light py-4">
            {/* ---------- PAGE HEADER ---------- */}
            <div className="container mb-4">
                <div className="row">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-4 bg-primary text-white rounded">
                                <div className="d-flex align-items-center">
                                    <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                                         style={{width: '60px', height: '60px'}}>
                                        <i className="fas fa-book fa-2x"></i>
                                    </div>
                                    <div>
                                        <h1 className="mb-1 fw-bold">Add New Course</h1>
                                        <p className="mb-0 fs-5">Create and configure a new academic course</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8">
                        <div className="card shadow-lg border-0">
                            <div className="card-header bg-white border-bottom py-3">
                                <h4 className="mb-0 text-center text-dark fw-bold">
                                    <i className="fas fa-plus-circle text-primary me-2"></i>
                                    Course Information
                                </h4>
                            </div>
                            <div className="card-body p-4 bg-white">
                                <Formik
                                    enableReinitialize={true}   // 👈 this allows reloading form values when "course" changes
                                    initialValues={{
                                        courseName: course.courseName,
                                        description: course.description,
                                        units: course.units,
                                    }}
                                    validationSchema={Yup.object({
                                        courseName: Yup.string()
                                            .required('Course name is required'),
                                        description: Yup.string()
                                            .required('Description is required'),
                                        units: Yup.number()
                                            .integer()
                                            .min(1,"Course must have at least 1 unit")
                                            .max(4,"Course can't have more than 4 units")
                                            .required('Units are required'),
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    <Form>
                                        <div className="mb-4">
                                            <label className="form-label fw-bold text-dark mb-2">
                                                <i className="fas fa-book me-2 text-primary"></i>
                                                Course Name
                                            </label>
                                            <MyTextInput
                                                name="courseName"
                                                type="text"
                                                placeholder="Enter course name (e.g., Software Engineering)"
                                                className="form-control form-control-lg border-2"
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label fw-bold text-dark mb-2">
                                                <i className="fas fa-info-circle me-2 text-primary"></i>
                                                Description
                                            </label>
                                            <MyTextInput
                                                name="description"
                                                type="text"
                                                placeholder="Enter course description"
                                                className="form-control form-control-lg border-2"
                                            />
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label fw-bold text-dark mb-2">
                                                <i className="fas fa-weight-hanging me-2 text-primary"></i>
                                                Course Units
                                            </label>
                                            <MyTextInput
                                                name="units"
                                                type="number"
                                                placeholder="Enter units (1-4)"
                                                className="form-control form-control-lg border-2"
                                                min="1"
                                                max="4"
                                            />
                                            <div className="form-text text-muted mt-2">
                                                <i className="fas fa-info-circle me-1"></i>
                                                Select between 1-4 units for this course
                                            </div>
                                        </div>

                                        <div className="d-grid gap-3 mt-4">
                                            <button type="submit" className="btn btn-primary btn-lg py-3 fw-bold">
                                                <i className="fas fa-save me-2"></i>
                                                Edit Course
                                            </button>
                                            <button 
                                                type="button" 
                                                onClick={() => navigate('/courses')}
                                                className="btn btn-outline-secondary btn-lg py-2"
                                            >
                                                <i className="fas fa-arrow-left me-2"></i>
                                                Back to Courses
                                            </button>
                                        </div>
                                    </Form>
                                </Formik>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditCourse;


