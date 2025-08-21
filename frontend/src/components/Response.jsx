import { useParams } from "react-router-dom";
import moment from "moment";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useState } from "react";
import ResponseDataService from "../api/ResponseDataService";
import AuthenticationService from "../auth/AuthenticationService";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LogDataService from "../api/LogDataService";
import StudentDataService from "../api/StudentDataService";

const Response = () => {
    const navigete = useNavigate();
    const { applicantEmail, responseId, applicantId } = useParams();
    const [response, setResponse] = useState(
        {
            applicantEmail: applicantEmail,
            accepted: false,
            responseText: '',
            dateCreated: undefined,
        });

    const [stId, setStId] = useState(-1);



    useEffect(() => {
        console.log("From Response Use Effect responseId =", responseId);
        console.log("From Response Use Effect applicantEmail =", applicantEmail);
        // First Time Response
        if (responseId === "new") {
            return
        }

        let username = AuthenticationService.getLoggedInUserName();
        ResponseDataService.retrieveResponse(applicantEmail)
            .then(response => {
                setResponse({
                    responseText: response.data.responseText,
                    targetDate: moment(response.data.targetDate).format('YYYY-MM-DD')
                })
            }
            )
    }, [])


    let { accepted, responseText } = response;

    const validate = (values) => {
        let errors = {};
        if (!values.responseText) {
            errors.responseText = "Enter a responseText";
        }
        else if (values.responseText.length < 5) {
            errors.responseText = "Enter at least 5 letters";
        }

        return errors;
    }



    const onSubmit = (values) => {
        console.log(values)

        let createdResponse = {
            responseText: values.responseText,
            accepted: values.accepted,
            dateCreated: new Date(),
        }

        let createdLog = {
            logType: 'Response',
            response: createdResponse,
            dateCreated: new Date(),
        }

        let createdStuInfo = {
            applicantId: applicantId, // todo: change
            stId: values.stId,
        }



        if (responseId === "new") {
            console.log('responseId = new so Creating response')
            let username = AuthenticationService.getLoggedInUserName();
            ResponseDataService.createResponse(applicantEmail, createdResponse)
                .then(
                    (resp) => {
                        LogDataService.createLog(createdLog, applicantEmail)
                    }
                )
                .then(
                    (resp) => {
                        console.log("Sending createdStu", createdStuInfo)
                        StudentDataService.createStudent(createdStuInfo)
                    }
                )
                .then(
                    () => { navigete('/responses') }
                )
        } else {
            let username = AuthenticationService.getLoggedInUserName();
            ResponseDataService.updateResponse(responseId, createdResponse)
                .then(
                    () => { navigete('/responses') }
                )
                .then(
                    () => {
                        console.log("updatng student", createdStuInfo)
                        StudentDataService.updateStudent(createdStuInfo)
                    }
                )
        }
    }

    return (
        <div className="min-vh-100 bg-light py-4">
            <div className="container">
                {/* Page Header */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-4 bg-primary text-white rounded">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h1 className="mb-1 fw-bold text-white">
                                            <i className="fas fa-reply me-2"></i>
                                            {responseId === "new" ? "Create Response" : "Edit Response"}
                                        </h1>
                                        <p className="mb-0 fs-5 text-white opacity-75">
                                            {responseId === "new" ? "Send a response to the applicant" : "Update the existing response"}
                                        </p>
                                    </div>
                                    <div className="d-flex align-items-center">
                                        <div className="bg-white rounded-pill px-3 py-2 shadow-sm">
                                            <i className="fas fa-user text-primary me-2"></i>
                                            <span className="text-dark fw-medium">{applicantEmail}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Form Card */}
                <div className="row justify-content-center">
                    <div className="col-lg-8 col-xl-7">
                        <div className="card border-0 shadow-lg">
                            <div className="card-header bg-white border-bottom py-4">
                                <div className="d-flex align-items-center">
                                    <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3"
                                        style={{ width: '50px', height: '50px' }}>
                                        <i className="fas fa-envelope"></i>
                                    </div>
                                    <div>
                                        <h4 className="mb-1 fw-bold text-dark">Application Response</h4>
                                        <p className="mb-0 text-muted">Complete the form below to send your response</p>
                                    </div>
                                </div>
                            </div>

                            <div className="card-body p-4">
                                <Formik
                                    initialValues={{ accepted, responseText, stId: stId }}
                                    onSubmit={onSubmit}
                                    validate={validate}
                                    validateOnChange={true}
                                    validateOnBlur={true}
                                    enableReinitialize={true}
                                >
                                    {({ values, errors, touched }) => (
                                        <Form>
                                            {/* Decision Section */}
                                            <div className="mb-4">
                                                <div className="card bg-light border-0">
                                                    <div className="card-body p-4">
                                                        <h5 className="fw-bold text-dark mb-3">
                                                            <i className="fas fa-gavel me-2 text-primary"></i>
                                                            Application Decision
                                                        </h5>

                                                        <div className="row">
                                                            <div className="col-md-6">
                                                                <div className="form-check p-3 border rounded bg-white shadow-sm mb-3 mb-md-0">
                                                                    <Field
                                                                        type="radio"
                                                                        className="form-check-input"
                                                                        name="accepted"
                                                                        value="true"
                                                                        id="accepted-yes"
                                                                    />
                                                                    <label className="form-check-label w-100" htmlFor="accepted-yes">
                                                                        <div className="d-flex align-items-center">
                                                                            <i className="fas fa-check-circle text-success fa-2x me-3"></i>
                                                                            <div>
                                                                                <div className="fw-bold text-success">Accept Application</div>
                                                                                <small className="text-muted">Approve this applicant</small>
                                                                            </div>
                                                                        </div>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-check p-3 border rounded bg-white shadow-sm">
                                                                    <Field
                                                                        type="radio"
                                                                        className="form-check-input"
                                                                        name="accepted"
                                                                        value="false"
                                                                        id="accepted-no"
                                                                    />
                                                                    <label className="form-check-label w-100" htmlFor="accepted-no">
                                                                        <div className="d-flex align-items-center">
                                                                            <i className="fas fa-times-circle text-danger fa-2x me-3"></i>
                                                                            <div>
                                                                                <div className="fw-bold text-danger">Reject Application</div>
                                                                                <small className="text-muted">Decline this applicant</small>
                                                                            </div>
                                                                        </div>
                                                                    </label>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Response Text Section */}
                                            <div className="mb-4">
                                                <label className="form-label fw-bold text-dark mb-3">
                                                    <i className="fas fa-comment-alt me-2 text-primary"></i>
                                                    Response Message
                                                </label>
                                                <Field
                                                    as="textarea"
                                                    className={`form-control form-control-lg ${errors.responseText && touched.responseText ? 'is-invalid' : ''}`}
                                                    name="responseText"
                                                    rows="5"
                                                    placeholder="Enter your response message to the applicant..."
                                                    style={{ resize: 'vertical' }}
                                                />
                                                <ErrorMessage name="responseText" component="div" className="invalid-feedback" />
                                                <div className="form-text">
                                                    <i className="fas fa-info-circle me-1"></i>
                                                    This message will be sent to the applicant via email
                                                </div>
                                            </div>

                                            {/* Student ID Section (only if accepted) */}
                                            {values.accepted === "true" && (
                                                <div className="mb-4">
                                                    <div className="alert alert-success border-0 shadow-sm">
                                                        <div className="d-flex align-items-center mb-3">
                                                            <i className="fas fa-graduation-cap text-success fa-lg me-2"></i>
                                                            <h6 className="mb-0 fw-bold text-success">Student Registration</h6>
                                                        </div>
                                                        <label className="form-label fw-bold text-dark mb-2">
                                                            Assign Student ID
                                                        </label>
                                                        <Field
                                                            className="form-control form-control-lg"
                                                            type="text"
                                                            name="stId"
                                                            placeholder="Enter student ID (e.g., ST2024001)"
                                                        />
                                                        <div className="form-text">
                                                            <i className="fas fa-lightbulb me-1"></i>
                                                            This ID will be used for the student's academic records
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* Action Buttons */}
                                            <div className="d-flex gap-3 pt-3 border-top">
                                                <button
                                                    type="submit"
                                                    className="btn btn-primary btn-lg px-4 py-3 flex-grow-1"
                                                >
                                                    <i className="fas fa-paper-plane me-2"></i>
                                                    {responseId === "new" ? "Send Response" : "Update Response"}
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                                                    onClick={() => navigete('/responses')}
                                                >
                                                    <i className="fas fa-times me-2"></i>
                                                    Cancel
                                                </button>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
                            </div>
                        </div>
                    </div>

                    {/* Side Information Panel */}
                    <div className="col-lg-4 col-xl-3 mt-4 mt-lg-0">
                        <div className="card border-0 shadow-sm">
                            <div className="card-header bg-light border-bottom py-3">
                                <h6 className="mb-0 fw-bold text-dark">
                                    <i className="fas fa-info-circle me-2 text-info"></i>
                                    Response Guidelines
                                </h6>
                            </div>
                            <div className="card-body p-3">
                                <div className="mb-3">
                                    <div className="d-flex align-items-start mb-2">
                                        <i className="fas fa-check text-success me-2 mt-1"></i>
                                        <small className="text-muted">Be clear and professional in your response</small>
                                    </div>
                                    <div className="d-flex align-items-start mb-2">
                                        <i className="fas fa-check text-success me-2 mt-1"></i>
                                        <small className="text-muted">Include next steps for accepted applicants</small>
                                    </div>
                                    <div className="d-flex align-items-start mb-2">
                                        <i className="fas fa-check text-success me-2 mt-1"></i>
                                        <small className="text-muted">Provide constructive feedback for rejections</small>
                                    </div>
                                    <div className="d-flex align-items-start">
                                        <i className="fas fa-check text-success me-2 mt-1"></i>
                                        <small className="text-muted">Double-check student ID for accepted applicants</small>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card border-0 shadow-sm mt-3">
                            <div className="card-body p-3 text-center">
                                <i className="fas fa-envelope fa-2x text-muted mb-2"></i>
                                <h6 className="fw-bold text-dark mb-1">Email Notification</h6>
                                <small className="text-muted">The applicant will receive an email with your response</small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Response;








