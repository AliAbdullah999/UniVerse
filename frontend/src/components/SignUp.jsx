import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthenticationService from '../auth/AuthenticationService';
import MyTextInput from './MyFormikComponents/MyTextInput';
import MyCheckbox from './MyFormikComponents/MyCheckBox';
import ApplicantDataService from '../api/ApplicantDataService';
import LogDataService from '../api/LogDataService';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const SignUp = (outProps) => {
    const navigate = useNavigate();

    const handleSubmit = async (values) => {
        try {
            const createdApplicant = {
                firstName: values.firstName,
                lastName: values.lastName,
                email: values.email,
                password: values.password,
                confirmPassword: values.confirmPassword,
            };

            const createdLog = {
                logType: 'SignUp',
                applicant: createdApplicant,
                dateCreated: new Date(),
            };


            try {
                // Step 1: Create applicant
                await ApplicantDataService.createApplicant(createdApplicant);
            } catch (applicantError) {
                console.error("Applicant creation failed:", applicantError);
                alert("Applicant creation failed. Please try again.", applicantError);
                return;
            }

            // Step 2: Try to create log, but ignore if it fails
            try {
                await LogDataService.createLog(createdLog, "signUp");
            } catch (logError) {
                console.warn("Log creation failed, continuing anyway:", logError);
                // Optionally send this to a bug tracker or log to a backend
            }

            // Step 3: Continue app flow no matter what
            outProps.setIsLoggedIn(true);
            outProps.setEmail(values.email);
            AuthenticationService.registerSuccesfullLogin(values.firstName);
            navigate(`/welcome/${values.firstName}`);

        } catch (error) {
            console.error("Sign-up failed:", error);
            alert("Something went wrong while creating your account. Please try again.");
        }
    };



    return (
        <div className="min-vh-100 d-flex align-items-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-5">
                                {/* Header */}
                                <div className="text-center mb-4">
                                    <div className="avatar-sm bg-primary text-white rounded-circle  d-inline-flex align-items-center justify-content-center mb-3">
                                        <i className="fas fa-user-plus fa-2x"></i>
                                    </div>
                                    <h2 className="fw-bold text-dark">Create Account</h2>
                                    <p className="text-muted">Join UniVerse today</p>
                                </div>

                                <Formik
                                    initialValues={{
                                        firstName: '',
                                        lastName: '',
                                        email: '',
                                        password: '',
                                        confirmPassword: '',
                                        acceptedTerms: false,
                                    }}
                                    validationSchema={Yup.object({
                                        firstName: Yup.string().required('First name is required'),
                                        lastName: Yup.string().required('Last name is required'),
                                        email: Yup.string().email('Invalid email').required('Email is required'),
                                        password: Yup.string().min(4, 'Password must be at least 4 characters').required('Password is required'),
                                        confirmPassword: Yup.string()
                                            .oneOf([Yup.ref('password')], 'Passwords must match')
                                            .required('Please confirm your password'),
                                        acceptedTerms: Yup.boolean().oneOf([true], 'You must accept the terms')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    <Form>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <MyTextInput
                                                    label="First Name"
                                                    name="firstName"
                                                    type="text"
                                                    placeholder="Enter first name"
                                                    className="form-control form-control-lg"
                                                />
                                            </div>
                                            <div className="col-md-6">
                                                <MyTextInput
                                                    label="Last Name"
                                                    name="lastName"
                                                    type="text"
                                                    placeholder="Enter last name"
                                                    className="form-control form-control-lg"
                                                />
                                            </div>
                                            <div className="col-12">
                                                <MyTextInput
                                                    label="Email Address"
                                                    name="email"
                                                    type="email"
                                                    placeholder="Enter email address"
                                                    className="form-control form-control-lg"
                                                />
                                            </div>
                                            <div className="col-12">
                                                <MyTextInput
                                                    label="Password"
                                                    name="password"
                                                    type="password"
                                                    placeholder="Create password"
                                                    className="form-control form-control-lg"
                                                />
                                            </div>
                                            <div className="col-12">
                                                <MyTextInput
                                                    label="Confirm Password"
                                                    name="confirmPassword"
                                                    type="password"
                                                    placeholder="Confirm password"
                                                    className="form-control form-control-lg"
                                                />
                                            </div>
                                            <div className="col-12">
                                                <MyCheckbox name="acceptedTerms" className="form-check-input">
                                                    I agree to the <a href="#" className="text-primary">Terms of Service</a> and <a href="#" className="text-primary">Privacy Policy</a>
                                                </MyCheckbox>
                                            </div>
                                            <div className="col-12">
                                                <button type="submit" className="btn btn-primary btn-lg w-100">
                                                    <i className="fas fa-user-plus me-2"></i>
                                                    Create Account
                                                </button>
                                            </div>
                                        </div>
                                    </Form>
                                </Formik>

                                <div className="text-center mt-4">
                                    <p className="text-muted">
                                        Already have an account?
                                        <Link to="/login" className="text-primary text-decoration-none ms-1">
                                            Sign in here
                                        </Link>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
