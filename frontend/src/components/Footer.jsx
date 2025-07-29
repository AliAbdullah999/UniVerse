
const Footer = () => {
    return (
        <footer className="footer bg-dark text-light py-5 mt-auto">
            <div className="container">
                <div className="row">
                    {/* Brand Section */}
                    <div className="col-lg-6 col-md-6 mb-4">
                        <div className="d-flex align-items-center mb-3">
                            <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                                 style={{width: '40px', height: '40px'}}>
                                <i className="fas fa-university text-white"></i>
                            </div>
                            <h5 className="fw-bold text-white mb-0">UniVerse</h5>
                        </div>
                        <p className="text-muted mb-3">
                            Comprehensive University Management System for modern educational institutions.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h6 className="fw-bold text-white mb-3">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <a href="/courses" className="text-muted text-decoration-none hover-primary">
                                    <i className="fas fa-book me-2"></i>Courses
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/students" className="text-muted text-decoration-none hover-primary">
                                    <i className="fas fa-graduation-cap me-2"></i>Students
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/applicants" className="text-muted text-decoration-none hover-primary">
                                    <i className="fas fa-users me-2"></i>Applicants
                                </a>
                            </li>
                            <li className="mb-2">
                                <a href="/grades" className="text-muted text-decoration-none hover-primary">
                                    <i className="fas fa-chart-line me-2"></i>Grades
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div className="col-lg-3 col-md-6 mb-4">
                        <h6 className="fw-bold text-white mb-3">Contact Info</h6>
                        <div className="text-muted">
                            <div className="mb-2">
                                <i className="fas fa-map-marker-alt me-2 text-primary"></i>
                                123 University Ave, Education City
                            </div>
                            <div className="mb-2">
                                <i className="fas fa-phone me-2 text-primary"></i>
                                +1 (555) 123-4567
                            </div>
                            <div className="mb-2">
                                <i className="fas fa-envelope me-2 text-primary"></i>
                                info@universe.edu
                            </div>
                        </div>
                    </div>
                </div>

                <hr className="my-4 border-secondary" />

                {/* Bottom Section */}
                <div className="row align-items-center">
                    <div className="col-md-12 text-center">
                        <p className="text-muted mb-0">
                            © 2025 UniVerse. All Rights Reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer;

