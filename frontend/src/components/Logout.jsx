
import { useEffect } from "react";
import { Link } from "react-router-dom";
import AuthenticationService from "../auth/AuthenticationService";

const Logout = ({ setIsLoggedIn }) => {
    
    useEffect(() => {
        // Clear authentication when component mounts
        AuthenticationService.logout();
        if (setIsLoggedIn) {
            setIsLoggedIn(false);
        }
    }, [setIsLoggedIn]);

    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-5 text-center">
                                {/* Success Icon */}
                                <div className="mb-4">
                                    <div className="bg-success text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" 
                                         style={{width: '80px', height: '80px'}}>
                                        <i className="fas fa-check fa-3x"></i>
                                    </div>
                                </div>

                                {/* Main Message */}
                                <h1 className="fw-bold text-dark mb-3">Successfully Logged Out</h1>
                                <p className="text-muted fs-5 mb-4">
                                    Thank you for using UniVerse. Your session has been securely ended.
                                </p>

                                {/* Security Message */}
                                <div className="alert alert-info border-0 mb-4">
                                    <div className="d-flex align-items-center">
                                        <i className="fas fa-shield-alt text-info me-3 fa-lg"></i>
                                        <div className="text-start">
                                            <small className="fw-bold text-info">Security Notice</small>
                                            <div className="small text-muted">
                                                For your security, please close your browser if you're on a shared computer.
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                <div className="d-grid gap-3">
                                    <Link to="/login" className="btn btn-primary btn-lg py-3 fw-bold">
                                        <i className="fas fa-sign-in-alt me-2"></i>
                                        Sign In Again
                                    </Link>
                                    
                                    <div className="row g-2">
                                        <div className="col-6">
                                            <Link to="/sign-up" className="btn btn-outline-success btn-lg py-2 w-100">
                                                <i className="fas fa-user-plus me-1"></i>
                                                Sign Up
                                            </Link>
                                        </div>
                                        <div className="col-6">
                                            <a href="http://localhost:4200/" className="btn btn-outline-secondary btn-lg py-2 w-100">
                                                <i className="fas fa-home me-1"></i>
                                                Home
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Footer Message */}
                                <div className="mt-4 pt-3 border-top">
                                    <p className="text-muted small mb-0">
                                        <i className="fas fa-heart text-danger me-1"></i>
                                        Thank you for choosing UniVerse University Management System
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info Card */}
                        <div className="card border-0 shadow-sm mt-4">
                            <div className="card-body p-4">
                                <div className="row text-center">
                                    <div className="col-4">
                                        <div className="text-primary mb-2">
                                            <i className="fas fa-clock fa-2x"></i>
                                        </div>
                                        <h6 className="fw-bold text-dark mb-1">24/7 Access</h6>
                                        <small className="text-muted">Available anytime</small>
                                    </div>
                                    <div className="col-4">
                                        <div className="text-success mb-2">
                                            <i className="fas fa-shield-alt fa-2x"></i>
                                        </div>
                                        <h6 className="fw-bold text-dark mb-1">Secure</h6>
                                        <small className="text-muted">Your data is safe</small>
                                    </div>
                                    <div className="col-4">
                                        <div className="text-info mb-2">
                                            <i className="fas fa-headset fa-2x"></i>
                                        </div>
                                        <h6 className="fw-bold text-dark mb-1">Support</h6>
                                        <small className="text-muted">We're here to help</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Logout;
