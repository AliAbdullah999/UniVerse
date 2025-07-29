import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthenticationService from "../auth/AuthenticationService";

const Header = (props) => {
    const [isUserLoggedIn, setIsUserLoggedin] = useState(false);
    const [isNavCollapsed, setIsNavCollapsed] = useState(true);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        setIsUserLoggedin(AuthenticationService.isUserLoggedIn());
        console.log("from Header use effect");
    }, [])

    const handleLogout = () => {
        AuthenticationService.logout();
        props.setIsLoggedIn(false);
        navigate("/logout");
    }

    const handleNavCollapse = () => setIsNavCollapsed(!isNavCollapsed);

    const toggleDropdown = () => {
        setIsDropdownOpen(!isDropdownOpen);
    };

    const handleLogoutClick = (e) => {
        e.preventDefault();
        handleLogout();
        setIsNavCollapsed(true);
        setIsDropdownOpen(false);
    };

    const isActiveRoute = (path) => {
        return location.pathname === path || location.pathname.startsWith(path);
    };

    const navItems = [
        { path: "/welcome/Ali", label: "Home", icon: "fas fa-home" },
        { path: "/course", label: "Add Course", icon: "fas fa-plus-circle" },
        { path: "/courses", label: "Courses", icon: "fas fa-book" },
        { path: "/grades", label: "Grades", icon: "fas fa-chart-line" },
        { path: "/main", label: "Application", icon: "fas fa-file-alt" },
        { path: "/responses", label: "Responses", icon: "fas fa-reply-all" },
        { path: "/applicants", label: "Applicants", icon: "fas fa-users" },
        { path: "/students", label: "Students", icon: "fas fa-graduation-cap" },
        { path: "/archive", label: "Archive", icon: "fas fa-archive" }
    ];

    return (
        <header className="sticky-top">
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg">
                <div className="container-fluid px-4">
                    {/* Brand */}
                    <Link to="/" className="navbar-brand d-flex align-items-center py-2">
                        <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-3" 
                             style={{width: '40px', height: '40px'}}>
                            <i className="fas fa-university text-white"></i>
                        </div>
                        <span className="fw-bold fs-4 text-white">UniVerse</span>
                    </Link>

                    {/* Mobile Toggle */}
                    <button 
                        className="navbar-toggler border-0 shadow-none" 
                        type="button"
                        onClick={handleNavCollapse}
                        aria-expanded={!isNavCollapsed}
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Navigation */}
                    <div className={`collapse navbar-collapse ${!isNavCollapsed ? 'show' : ''}`}>
                        {/* Main Navigation */}
                        {props.loggedIn && (
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                {navItems.map((item, index) => (
                                    <li key={index} className="nav-item mx-1">
                                        <Link 
                                            className={`nav-link px-3 py-2 rounded-pill transition-all ${
                                                isActiveRoute(item.path) 
                                                    ? 'bg-primary text-white fw-bold' 
                                                    : 'text-light hover-bg-primary'
                                            }`}
                                            to={item.path}
                                            onClick={() => setIsNavCollapsed(true)}
                                        >
                                            <i className={`${item.icon} me-2`}></i>
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        )}

                        {/* User Actions */}
                        <ul className="navbar-nav ms-auto">
                            {!props.loggedIn ? (
                                <>
                                    <li className="nav-item mx-1">
                                        <Link 
                                            className={`nav-link px-4 py-2 rounded-pill border border-primary text-primary fw-medium ${
                                                isActiveRoute('/login') ? 'bg-primary text-white' : 'hover-bg-primary'
                                            }`}
                                            to="/login"
                                            onClick={() => setIsNavCollapsed(true)}
                                        >
                                            <i className="fas fa-sign-in-alt me-2"></i>
                                            Login
                                        </Link>
                                    </li>
                                    <li className="nav-item mx-1">
                                        <Link 
                                            className={`nav-link px-4 py-2 rounded-pill bg-primary text-white fw-medium ${
                                                isActiveRoute('/sign-up') ? 'bg-secondary' : 'hover-bg-secondary'
                                            }`}
                                            to="/sign-up"
                                            onClick={() => setIsNavCollapsed(true)}
                                        >
                                            <i className="fas fa-user-plus me-2"></i>
                                            Sign Up
                                        </Link>
                                    </li>
                                </>
                            ) : (
                                <li className="nav-item dropdown">
                                    <div className={`dropdown ${isDropdownOpen ? 'show' : ''}`}>
                                        <button 
                                            className="btn btn-outline-light dropdown-toggle d-flex align-items-center px-3 py-2 rounded-pill"
                                            type="button" 
                                            onClick={toggleDropdown}
                                            aria-expanded={isDropdownOpen}
                                        >
                                            <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center me-2" 
                                                 style={{width: '32px', height: '32px'}}>
                                                <i className="fas fa-user text-white"></i>
                                            </div>
                                            <span className="fw-medium">
                                                {AuthenticationService.getLoggedInUserName() || 'User'}
                                            </span>
                                        </button>
                                        <ul className={`dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2 ${isDropdownOpen ? 'show' : ''}`}>
                                            <li>
                                                <div className="dropdown-header">
                                                    <i className="fas fa-user-circle me-2 text-primary"></i>
                                                    Account
                                                </div>
                                            </li>
                                            <li><hr className="dropdown-divider" /></li>
                                            <li>
                                                <button 
                                                    className="dropdown-item py-2 text-danger w-100 text-start border-0 bg-transparent"
                                                    onClick={handleLogoutClick}
                                                >
                                                    <i className="fas fa-sign-out-alt me-2"></i>
                                                    Logout
                                                </button>
                                            </li>
                                        </ul>
                                    </div>
                                </li>
                            )}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    )
}

export default Header;


