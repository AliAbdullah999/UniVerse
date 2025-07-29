import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthenticationService from "../auth/AuthenticationService";
import useFetch from "./useFetch";
import { useEffect } from "react";
import fpass from "./resources/Forgot.gif"
import React from "react";
import ApplicantDataService from "../api/ApplicantDataService";
import MyTextInput from './MyFormikComponents/MyTextInput';

const Login = (props) => {
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [passwordError, setpasswordError] = useState("");
    const [emailError, setEmailError] = useState("");
    const [forgot, setForgot] = useState(false);
    const [hasLoginFailed, setHasLoginFailed] = useState(false);
    const [showSuccessMessage, setShowSuccessMessage] = useState(false);

    const { data: applicants } = useFetch('http://localhost:8080/applicants');
    let NAME;
    const navigate = useNavigate();

    const handleValidation = (event) => {
        console.log("applicants",applicants);
        let formIsValid = true;
        console.log("Handling Validation");
        if (!email.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) {
            console.log("Not Valid email");
            formIsValid = false;
            setEmailError("email Not Valid");
            return false;
        } else {
            setEmailError("");
            console.log("Valid email");
            formIsValid = true;
        }
        if (applicants.length > 0) {
            applicants.forEach(element => {
                if (element.email === email) {
                    console.log("Found");
                    console.log("Element Pass: ", element.password);
                    console.log("Entered Pass: ", password);
                    if (element.password === password) {
                        console.log("Password matched");
                        if (element.firstName) {
                            NAME = element.firstName;
                        }
                        else {
                            NAME = element.email;
                        }
                        console.log("Name is", element.firstName);
                        console.log("NAME is", NAME);
                        console.log("form is", formIsValid);
                        formIsValid = true;
                        console.log("form is", formIsValid);
                        applicants.length = 0;
                    }
                    else {
                        setpasswordError("Wrong Password");
                        formIsValid = false;
                    }
                }
                else {
                    setEmailError("Email not Found");
                    formIsValid = false;
                }
            });
        } else {
            setEmailError("Empty DB");
            formIsValid = false;
        }

        return formIsValid;
    }

    const handleSubmit = (values) => {
        setEmail(values.username);
        // Use the existing validation logic but with Formik values
        let formIsValid = true;
        
        if (!values.username.match(/^\w+@[a-zA-Z_]+?\.[a-zA-Z]{2,3}$/)) {
            setHasLoginFailed(true);
            setEmailError("email Not Valid");
            return;
        }
        
        if (applicants.length > 0) {
            const user = applicants.find(element => element.email === values.username);
            if (user && user.password === values.password) {
                NAME = user.firstName || user.email;
                setShowSuccessMessage(true);
                setHasLoginFailed(false);
                props.setIsLoggedIn(true);
                props.setEmail(values.username);
                AuthenticationService.registerSuccesfullLogin(NAME);
                navigate(`/welcome/${NAME}`);
            } else {
                setHasLoginFailed(true);
                setShowSuccessMessage(false);
            }
        } else {
            setHasLoginFailed(true);
            setEmailError("Empty DB");
        }
    }

    const loginSubmit = (e) => {
        e.preventDefault();
        let validated = handleValidation()
        console.log(validated);
        if (validated) {
            props.setIsLoggedIn(true);
            props.setEmail(email);
            AuthenticationService.registerSuccesfullLogin(NAME);
            console.log(`Navigating to /welcome/${NAME}`);
            navigate(`/welcome/${NAME}`);
        }
    }

    return (
        <div className="min-vh-100 d-flex align-items-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-4">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-5">
                                {/* Header */}
                                <div className="text-center mb-4">
                                    <div className="avatar-lg bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3">
                                        <i className="fas fa-sign-in-alt fa-2x"></i>
                                    </div>
                                    <h2 className="fw-bold text-dark">Welcome Back</h2>
                                    <p className="text-muted">Sign in to your account</p>
                                </div>

                                {hasLoginFailed && (
                                    <div className="alert alert-danger d-flex align-items-center" role="alert">
                                        <i className="fas fa-exclamation-triangle me-2"></i>
                                        Invalid credentials. Please try again.
                                    </div>
                                )}

                                {showSuccessMessage && (
                                    <div className="alert alert-success d-flex align-items-center" role="alert">
                                        <i className="fas fa-check-circle me-2"></i>
                                        Login successful!
                                    </div>
                                )}

                                <Formik
                                    initialValues={{
                                        username: '',
                                        password: ''
                                    }}
                                    validationSchema={Yup.object({
                                        username: Yup.string().required('Username is required'),
                                        password: Yup.string().required('Password is required')
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    <Form>
                                        <div className="mb-3">
                                            <MyTextInput
                                                label="Username"
                                                name="username"
                                                type="text"
                                                placeholder="Enter your username"
                                                className="form-control form-control-lg"
                                            />
                                        </div>
                                        <div className="mb-4">
                                            <MyTextInput
                                                label="Password"
                                                name="password"
                                                type="password"
                                                placeholder="Enter your password"
                                                className="form-control form-control-lg"
                                            />
                                        </div>
                                        <button type="submit" className="btn btn-primary btn-lg w-100 mb-3">
                                            <i className="fas fa-sign-in-alt me-2"></i>
                                            Sign In
                                        </button>
                                    </Form>
                                </Formik>

                                <div className="text-center">
                                    <p className="text-muted">
                                        Don't have an account? 
                                        <Link to="/sign-up" className="text-primary text-decoration-none ms-1">
                                            Create one here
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
}
export default Login;


