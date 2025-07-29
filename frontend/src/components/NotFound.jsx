import { Link } from "react-router-dom";

const NotFound = () => {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-6 col-md-8 col-sm-10">
                        <div className="text-center">
                            {/* 404 Animation */}
                            <div className="mb-4">
                                <div className="position-relative d-inline-block">
                                    <h1 className="display-1 fw-bold text-primary opacity-25 mb-0" 
                                        style={{fontSize: '8rem', lineHeight: '1'}}>
                                        404
                                    </h1>
                                    <div className="position-absolute top-50 start-50 translate-middle">
                                        <i className="fas fa-search fa-3x text-muted"></i>
                                    </div>
                                </div>
                            </div>

                            {/* Error Message */}
                            <div className="mb-4">
                                <h2 className="fw-bold text-dark mb-3">Oops! Page Not Found</h2>
                                <p className="text-muted fs-5 mb-4">
                                    The page you're looking for doesn't exist or has been moved.
                                </p>
                            </div>

                            {/* Suggestions */}
                            <div className="card border-0 shadow-sm mb-4">
                                <div className="card-body p-4">
                                    <h6 className="fw-bold text-dark mb-3">
                                        <i className="fas fa-lightbulb text-warning me-2"></i>
                                        What you can do:
                                    </h6>
                                    <ul className="list-unstyled text-start mb-0">
                                        <li className="mb-2">
                                            <i className="fas fa-check text-success me-2"></i>
                                            Check the URL for typos
                                        </li>
                                        <li className="mb-2">
                                            <i className="fas fa-check text-success me-2"></i>
                                            Go back to the previous page
                                        </li>
                                        <li className="mb-2">
                                            <i className="fas fa-check text-success me-2"></i>
                                            Visit our homepage
                                        </li>
                                        <li className="mb-0">
                                            <i className="fas fa-check text-success me-2"></i>
                                            Use the navigation menu
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
                                <Link 
                                    to="/" 
                                    className="btn btn-primary btn-lg px-4 py-3"
                                >
                                    <i className="fas fa-home me-2"></i>
                                    Back to Homepage
                                </Link>
                                <button 
                                    onClick={() => window.history.back()} 
                                    className="btn btn-outline-secondary btn-lg px-4 py-3"
                                >
                                    <i className="fas fa-arrow-left me-2"></i>
                                    Go Back
                                </button>
                            </div>

                            {/* Quick Links */}
                            <div className="mt-5 pt-4 border-top">
                                <h6 className="text-muted mb-3">Quick Links</h6>
                                <div className="d-flex flex-wrap justify-content-center gap-3">
                                    <Link to="/courses" className="text-decoration-none">
                                        <div className="bg-white rounded p-3 shadow-sm hover-shadow-lg transition-all">
                                            <i className="fas fa-book text-primary mb-2 d-block"></i>
                                            <small className="text-dark fw-medium">Courses</small>
                                        </div>
                                    </Link>
                                    <Link to="/students" className="text-decoration-none">
                                        <div className="bg-white rounded p-3 shadow-sm hover-shadow-lg transition-all">
                                            <i className="fas fa-graduation-cap text-success mb-2 d-block"></i>
                                            <small className="text-dark fw-medium">Students</small>
                                        </div>
                                    </Link>
                                    <Link to="/applicants" className="text-decoration-none">
                                        <div className="bg-white rounded p-3 shadow-sm hover-shadow-lg transition-all">
                                            <i className="fas fa-users text-info mb-2 d-block"></i>
                                            <small className="text-dark fw-medium">Applicants</small>
                                        </div>
                                    </Link>
                                    <Link to="/grades" className="text-decoration-none">
                                        <div className="bg-white rounded p-3 shadow-sm hover-shadow-lg transition-all">
                                            <i className="fas fa-chart-line text-warning mb-2 d-block"></i>
                                            <small className="text-dark fw-medium">Grades</small>
                                        </div>
                                    </Link>
                                </div>
                            </div>

                            {/* Footer Message */}
                            <div className="mt-4">
                                <p className="text-muted small mb-0">
                                    <i className="fas fa-university text-primary me-1"></i>
                                    UniVerse University Management System
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .hover-shadow-lg:hover {
                    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
                    transform: translateY(-2px);
                }
                .transition-all {
                    transition: all 0.3s ease;
                }
            `}</style>
        </div>
    );
}

export default NotFound;
