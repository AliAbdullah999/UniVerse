import moment from "moment";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import CourseDataService from "../api/CourseDataService";
import ResponseDataService from "../api/ResponseDataService";

const Courses = () => {

    const [courses, setCourses] = useState([]);
    const [message, setMessage] = useState(null);
    const navigator = useNavigate();

    const loadCourses = () => {
        CourseDataService.retrieveAllCourses()
            .then(response => {
                setCourses(response.data);
            })
            .catch(error => {
                console.error("Failed to fetch courses:", error);
            });
    };

    useEffect(() => {
        loadCourses(); // Only run once when the component mounts
    }, []);

    const deleteCourseClicked = (id) => {
        CourseDataService.deleteCourse(id)
            .then(response => {
                setMessage(`Delete of course ${id} successful`);
                loadCourses(); // Refresh the course list
            })
            .catch(error => {
                console.error("Failed to delete course:", error);
            });
    };



    return (
        <div className="container-fluid py-4">
            {/* Page Header */}
            <div className="row mb-4">
                <div className="col-12">
                    <div className="card border-0 shadow-lg">
                        <div className="card-body p-4 bg-primary text-white rounded">
                            <div className="d-flex justify-content-between align-items-center">
                                <div>
                                    <h1 className="mb-1 fw-bold text-white">
                                        <i className="fas fa-book me-2"></i>
                                        Course Management
                                    </h1>
                                    <p className="mb-0 fs-5 text-white opacity-75">Manage all academic courses</p>
                                </div>
                                <Link to="/course" className="btn btn-light btn-lg shadow">
                                    <i className="fas fa-plus me-2"></i>
                                    Add New Course
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alerts */}
            {message && (
                <div className="alert alert-success alert-dismissible fade show shadow-sm" role="alert">
                    <i className="fas fa-check-circle me-2"></i>
                    {message}
                    <button type="button" className="btn-close" data-bs-dismiss="alert"></button>
                </div>
            )}

            {/* Courses Table */}
            <div className="row">
                <div className="col-12">
                    <div className="card border-0 shadow-lg">
                        <div className="card-header bg-white border-bottom py-3">
                            <div className="d-flex justify-content-between align-items-center">
                                <h4 className="mb-0 text-dark fw-bold">
                                    <i className="fas fa-list me-2 text-primary"></i>
                                    All Courses ({courses.length})
                                </h4>
                                <div className="btn-group">
                                    <button className="btn btn-outline-primary btn-sm">
                                        <i className="fas fa-download me-1"></i>Export
                                    </button>
                                    <button className="btn btn-outline-secondary btn-sm">
                                        <i className="fas fa-filter me-1"></i>Filter
                                    </button>
                                </div>
                            </div>
                        </div>
                        
                        <div className="card-body p-0">
                            {courses.length === 0 ? (
                                <div className="text-center py-5">
                                    <i className="fas fa-book fa-4x text-muted mb-3"></i>
                                    <h4 className="text-muted fw-bold">No courses found</h4>
                                    <p className="text-muted mb-3">Start by adding your first course</p>
                                    <Link to="/course" className="btn btn-primary btn-lg">
                                        <i className="fas fa-plus me-2"></i>
                                        Add Course
                                    </Link>
                                </div>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover mb-0">
                                        <thead className="table-light">
                                            <tr>
                                                <th className="fw-bold text-dark"><i className="fas fa-hashtag me-1"></i>ID</th>
                                                <th className="fw-bold text-dark"><i className="fas fa-book me-1"></i>Course Name</th>
                                                <th className="fw-bold text-dark"><i className="fas fa-info-circle me-1"></i>Description</th>
                                                <th className="fw-bold text-dark"><i className="fas fa-weight me-1"></i>Units</th>
                                                <th className="fw-bold text-dark"><i className="fas fa-cogs me-1"></i>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {courses.map(course => (
                                                <tr key={course.id}>
                                                    <td>
                                                        <span className="badge bg-secondary fs-6 px-2 py-1">{course.id}</span>
                                                    </td>
                                                    <td>
                                                        <div className="fw-bold text-dark">{course.courseName}</div>
                                                    </td>
                                                    <td>
                                                        <div className="text-truncate text-muted" style={{maxWidth: '200px'}} title={course.description}>
                                                            {course.description}
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className={`badge fs-6 px-2 py-1 ${course.units >= 3 ? 'bg-success' : 'bg-info'}`}>
                                                            {course.units} {course.units === 1 ? 'Unit' : 'Units'}
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <div className="btn-group btn-group-sm">
                                                            <button 
                                                                className="btn btn-outline-primary" 
                                                                onClick={() => navigator(`/courses/${course.id}`)}
                                                                title="Edit Course"
                                                            >
                                                                <i className="fas fa-edit"></i>
                                                            </button>
                                                            <button 
                                                                className="btn btn-outline-danger" 
                                                                onClick={() => deleteCourseClicked(course.id)}
                                                                title="Delete Course"
                                                            >
                                                                <i className="fas fa-trash"></i>
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Courses;




