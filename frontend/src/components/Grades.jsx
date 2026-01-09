import React from 'react';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';
import AuthenticationService from '../auth/AuthenticationService';
import MyTextInput from './MyFormikComponents/MyTextInput';
import MySelect from './MyFormikComponents/MySelect';
import CourseDataService from '../api/CourseDataService';
import SemesterDataService from '../api/SemesterDataService';
import LogDataService from '../api/LogDataService';
import GradesDataService from '../api/GradesDataService';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';


const Grades = (props) => {
    const semesters = ["22_Summer", "22_Fall", "23_Winter", "23_Summer", "23_Fall"]
    const [semesterId, setSemesterId] = useState(-1);
    const navigate = useNavigate();


    const [grades, setGrades] = useState([]);
    const [student, setStudent] = useState({});
    const [students, setStudents] = useState([]);

    const [courses, setCourses] = useState([]);

    const [submissionResult, setSubmissionResult] = useState({
        status: '',
        gradeViewDTOS: [],
        notFoundStudentIds: []
    });

    const [shouldNavigate, setShouldNavigate] = useState(false);

    const fetchCourses = async () => {
        try {
            const response = await CourseDataService.retrieveAllCourses();
            setCourses(response.data);
        } catch (error) {
            console.error("Error fetching grades:", error);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, [students]);

    useEffect(() => {
        if (shouldNavigate) {
            navigate('/courses', { replace: true });
            setShouldNavigate(false); // reset flag
        }
    }, [shouldNavigate, navigate]);

    const addStudent = (values) => {
        console.log("Values from Add Student", values);

        const inputtedStudent = {
            stId: values.stId,
            grade: values.grade
        };

        // Remove existing student if present
        const filteredStudents = students.filter(s => s.stId !== values.stId);

        // Add the new student
        setStudents([...filteredStudents, inputtedStudent]);
    };


    const handleSubmit = async (values) => {
        try {
            let createdSemester = {
                semesterName: values.semester,
            }
            const semesterResponse = await SemesterDataService.createSemester(createdSemester);
            const actualSemesterId = semesterResponse.data;
            setSemesterId(actualSemesterId);

            await LogDataService.createLog({
                logType: 'add Semester',
                dateCreated: new Date(),
            }, "add Semester");

            // Convert student list to map
            let gradesMap = {};
            students.forEach(st => {
                gradesMap[st.stId] = parseFloat(st.grade);
            });

            let createdGrades = {
                courseId: values.courseId,
                semesterId: actualSemesterId,
                grades: gradesMap
            }

            const gradesResponse = await GradesDataService.createGrades(createdGrades);
            setSubmissionResult(gradesResponse.data);

            await LogDataService.createLog({
                logType: 'add Grades',
                dateCreated: new Date(),
            }, "add Grades");

            // Don't navigate immediately to allow user to see the result
            // navigate('/courses');
        } catch (error) {
            console.error("Error submitting grades:", error);
            setSubmissionResult({
                status: 'failure',
                gradeViewDTOS: [],
                notFoundStudentIds: []
            });
        }
    }

    // Update the modal close handlers
    const handleCloseModal = () => {
        setSubmissionResult({
            status: '',
            gradeViewDTOS: [],
            notFoundStudentIds: []
        });
        setStudents([]); // Clear the students list
    };

    const handleGoToCourses = () => {
        setSubmissionResult({
            status: '',
            gradeViewDTOS: [],
            notFoundStudentIds: []
        });
        setStudents([]);
        setShouldNavigate(true); // trigger navigation after modal closes
    };

    return (
        <div className="min-vh-100 bg-light">
            {/* Main Container with Max Width and Padding */}
            <div className="container-fluid px-4 py-5" style={{ maxWidth: '1400px' }}>
                {/* Header Section */}
                <div className="row mb-5">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg overflow-hidden">
                            <div className="card-body p-0">
                                <div className="row g-0">
                                    <div className="col-md-8 p-4 p-lg-5 bg-success text-white">
                                        <h1 className="display-5 fw-bold mb-3">Grade Management</h1>
                                        <p className="lead mb-0">Record and manage student grades efficiently</p>
                                    </div>
                                    <div className="col-md-4 d-flex align-items-center justify-content-center bg-success-subtle p-4">
                                        <div className="text-center">
                                            <i className="fas fa-chart-line fa-4x text-success mb-3"></i>
                                            <h5 className="text-success mb-0">Grade Entry System</h5>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="row g-4">
                    {/* Form Section - Left Column */}
                    <div className="col-lg-8">
                        <div className="card shadow-lg border-0 h-100">
                            <div className="card-header bg-white border-bottom py-3">
                                <h4 className="mb-0 text-center text-dark fw-bold">
                                    <i className="fas fa-graduation-cap text-success me-2"></i>
                                    Grade Entry Form
                                </h4>
                            </div>
                            <div className="card-body p-4 bg-white">
                                <Formik
                                    initialValues={{
                                        courseId: -1,
                                        semester: semesters[0],
                                        stId: "",
                                        grade: ""
                                    }}
                                    validationSchema={Yup.object({
                                        stId: Yup.string()
                                            .required()
                                            .matches(/^[0-9]+$/, "Must be only digits")
                                            .min(4, 'Must be exactly 4 digits')
                                            .max(4, 'Must be exactly 4 digits'),
                                        grade: Yup.number()
                                            .required()
                                            .min(0, "Grade can't be less than 0")
                                            .max(20, "Grade can't be more than 20"),
                                    })}
                                    onSubmit={handleSubmit}
                                >
                                    {({ values, resetForm }) => (
                                        <Form>
                                            {/* Course and Semester Selection */}
                                            <div className="row g-4 mb-4">
                                                <div className="col-md-6">
                                                    <div className="card bg-light border-2">
                                                        <div className="card-body p-3">
                                                            <label className="form-label fw-bold text-dark mb-3">
                                                                <i className="fas fa-book me-2 text-primary"></i>
                                                                Select Course
                                                            </label>
                                                            <MySelect name="courseId" className="form-select form-select-lg border-2">
                                                                <option value={-1}>Choose a course...</option>
                                                                {courses.map(e => (
                                                                    <option key={e.id} value={e.id}>
                                                                        {e.courseName}
                                                                    </option>
                                                                ))}
                                                            </MySelect>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="card bg-light border-2">
                                                        <div className="card-body p-3">
                                                            <label className="form-label fw-bold text-dark mb-3">
                                                                <i className="fas fa-calendar me-2 text-primary"></i>
                                                                Select Semester
                                                            </label>
                                                            <MySelect name="semester" className="form-select form-select-lg border-2">
                                                                {semesters.map(e => (
                                                                    <option key={e.id} value={e}>{e}</option>
                                                                ))}
                                                            </MySelect>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Student Grade Entry */}
                                            <div className="card border-primary border-2 mb-4">
                                                <div className="card-header bg-primary text-white py-3">
                                                    <h5 className="mb-0 fw-bold">
                                                        <i className="fas fa-user-plus me-2"></i>
                                                        Add Student Grade
                                                    </h5>
                                                </div>
                                                <div className="card-body p-4 bg-white">
                                                    <div className="row g-4">
                                                        <div className="col-md-6">
                                                            <label className="form-label fw-bold text-dark mb-2">
                                                                <i className="fas fa-id-card me-2 text-primary"></i>
                                                                Student ID
                                                            </label>
                                                            <MyTextInput
                                                                name="stId"
                                                                type="text"
                                                                placeholder="Enter 4-digit student ID"
                                                                className="form-control form-control-lg border-2"
                                                                maxLength="4"
                                                            />
                                                        </div>
                                                        <div className="col-md-6">
                                                            <label className="form-label fw-bold text-dark mb-2">
                                                                <i className="fas fa-star me-2 text-primary"></i>
                                                                Grade (0-20)
                                                            </label>
                                                            <MyTextInput
                                                                name="grade"
                                                                type="number"
                                                                placeholder="Enter grade (0-20)"
                                                                className="form-control form-control-lg border-2"
                                                                min="0"
                                                                max="20"
                                                            />
                                                        </div>
                                                        <div className="col-12">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary btn-lg w-100 py-3 fw-bold"
                                                                onClick={() => {
                                                                    addStudent(values);
                                                                    resetForm({ values: { ...values, stId: '0000', grade: '0' } }); // reset student inputs
                                                                }}
                                                            >
                                                                <i className="fas fa-plus me-2"></i>
                                                                Add Student to List
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Students List */}
                                            <div className="card border-success border-2 mb-4">
                                                <div className="card-header bg-success text-white py-3">
                                                    <h5 className="mb-0 fw-bold">
                                                        <i className="fas fa-list me-2"></i>
                                                        Students Added ({students.length})
                                                    </h5>
                                                </div>
                                                <div className="card-body p-0 bg-white">
                                                    {students.length === 0 ? (
                                                        <div className="text-center py-5">
                                                            <i className="fas fa-users fa-4x text-muted mb-3"></i>
                                                            <h5 className="text-muted fw-bold">No students added yet</h5>
                                                            <p className="text-muted mb-0">Add students using the form above</p>
                                                        </div>
                                                    ) : (
                                                        <div className="table-responsive">
                                                            <table className="table table-hover mb-0">
                                                                <thead className="table-light">
                                                                    <tr>
                                                                        <th className="fw-bold text-dark">
                                                                            <i className="fas fa-id-card me-1"></i>
                                                                            Student ID
                                                                        </th>
                                                                        <th className="fw-bold text-dark">
                                                                            <i className="fas fa-star me-1"></i>
                                                                            Grade
                                                                        </th>
                                                                        <th className="fw-bold text-dark">
                                                                            <i className="fas fa-chart-bar me-1"></i>
                                                                            Status
                                                                        </th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {students.map((student, index) => (
                                                                        <tr key={index}>
                                                                            <td>
                                                                                <span className="badge bg-secondary fs-6 px-3 py-2">{student.stId}</span>
                                                                            </td>
                                                                            <td>
                                                                                <span className={`badge fs-6 px-3 py-2 ${student.grade >= 10 ? 'bg-success' : 'bg-danger'}`}>
                                                                                    {student.grade}/20
                                                                                </span>
                                                                            </td>
                                                                            <td>
                                                                                <span className={`badge fs-6 px-3 py-2 ${student.grade >= 10 ? 'bg-success' : 'bg-danger'}`}>
                                                                                    <i className={`fas ${student.grade >= 10 ? 'fa-check' : 'fa-times'} me-1`}></i>
                                                                                    {student.grade >= 10 ? 'Passed' : 'Failed'}
                                                                                </span>
                                                                            </td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Submit Button */}
                                            <div className="d-grid gap-3">
                                                <button
                                                    type="submit"
                                                    className="btn btn-success btn-lg py-3 fw-bold"
                                                    disabled={students.length === 0}
                                                >
                                                    <i className="fas fa-save me-2"></i>
                                                    Submit All Grades ({students.length} students)
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => navigate('/courses', { replace: true })}
                                                    className="btn btn-outline-secondary btn-lg py-2"
                                                >
                                                    <i className="fas fa-arrow-left me-2"></i>
                                                    Back to Courses
                                                </button>
                                            </div>
                                        </Form>
                                    )}
                                </Formik>
                            </div>
                        </div>
                    </div>

                    {/* Summary Section - Right Column */}
                    <div className="col-lg-4">
                        <div className="sticky-top" style={{ top: '2rem' }}>
                            {/* Quick Stats Card */}
                            <div className="card border-0 shadow-sm mb-4">
                                <div className="card-body p-4">
                                    <h5 className="card-title mb-4">
                                        <i className="fas fa-chart-pie me-2 text-primary"></i>
                                        Grade Summary
                                    </h5>
                                    <div className="row g-4">
                                        <div className="col-6">
                                            <div className="text-center p-3 bg-light rounded">
                                                <div className="h3 mb-1 text-success">{students.length}</div>
                                                <div className="small text-muted">Total Students</div>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="text-center p-3 bg-light rounded">
                                                <div className="h3 mb-1 text-primary">
                                                    {students.filter(s => s.grade >= 10).length}
                                                </div>
                                                <div className="small text-muted">Passing</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Students List Card */}
                            <div className="card border-0 shadow-sm">
                                <div className="card-header bg-primary text-white py-3">
                                    <h5 className="mb-0">
                                        <i className="fas fa-users me-2"></i>
                                        Recent Entries
                                    </h5>
                                </div>
                                <div className="card-body p-0">
                                    <div className="list-group list-group-flush">
                                        {students.slice(-5).map((student, index) => (
                                            <div key={index} className="list-group-item py-3">
                                                <div className="d-flex justify-content-between align-items-center">
                                                    <div>
                                                        <h6 className="mb-1">Student ID: {student.stId}</h6>
                                                        <small className="text-muted">Grade: {student.grade}/20</small>
                                                    </div>
                                                    <span className={`badge ${student.grade >= 10 ? 'bg-success' : 'bg-danger'}`}>
                                                        {student.grade >= 10 ? 'Pass' : 'Fail'}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submission Result Modal */}
                {submissionResult.status && (
                    <div
                        className="modal fade show"
                        style={{
                            display: 'block',
                            zIndex: 1050,
                            pointerEvents: 'auto'
                        }}
                        tabIndex="-1"
                    >
                        <div className="modal-dialog modal-dialog-centered modal-lg">
                            <div
                                className="modal-content border-0 shadow"
                                style={{ pointerEvents: 'auto' }}
                            >
                                <div className={`modal-header border-0 ${
                                    submissionResult?.status === 'success' ? 'bg-success' : 
                                    submissionResult?.status === 'partial success' ? 'bg-warning' : 
                                    'bg-danger'} text-white`}>
                                    <h5 className="modal-title fw-bold">
                                        <i className={`fas ${
                                            submissionResult?.status === 'success' ? 'fa-check-circle' : 
                                            submissionResult?.status === 'partial success' ? 'fa-exclamation-triangle' : 
                                            'fa-times-circle'
                                        } me-2`}></i>
                                        Submission Result: {submissionResult?.status?.toUpperCase()}
                                    </h5>
                                    <button 
                                        type="button" 
                                        className="btn-close btn-close-white" 
                                        onClick={handleCloseModal}
                                        aria-label="Close"
                                    ></button>
                                </div>
                                <div className="modal-body p-4">
                                    {submissionResult?.gradeViewDTOS?.length > 0 && (
                                        <>
                                            <h6 className="fw-bold text-success mb-3">
                                                <i className="fas fa-check me-2"></i>
                                                Successfully Added Grades:
                                            </h6>
                                            <div className="table-responsive mb-4">
                                                <table className="table table-hover">
                                                    <thead className="table-light">
                                                        <tr>
                                                            <th>Student ID</th>
                                                            <th>Course</th>
                                                            <th>Semester</th>
                                                            <th>Grade</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {submissionResult.gradeViewDTOS.map(grade => (
                                                            <tr key={grade.id}>
                                                                <td>{grade.studentId}</td>
                                                                <td>{grade.courseName}</td>
                                                                <td>{grade.semesterName}</td>
                                                                <td>
                                                                    <span className={`badge ${grade.grade >= 10 ? 'bg-success' : 'bg-danger'}`}>
                                                                        {grade.grade}/20
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </>
                                    )}
                                    
                                    {submissionResult?.notFoundStudentIds?.length > 0 && (
                                        <div className="alert alert-danger mb-0">
                                            <h6 className="fw-bold">
                                                <i className="fas fa-exclamation-triangle me-2"></i>
                                                Not Found Student IDs:
                                            </h6>
                                            <p className="mb-0">
                                                The following student IDs were not found in the system: <br/>
                                                {submissionResult.notFoundStudentIds.join(', ')}
                                            </p>
                                        </div>
                                    )}

                                    <div className="mt-4 d-flex justify-content-between">
                                        <button
                                            type="button"
                                            className="btn btn-secondary"
                                            onClick={handleCloseModal}
                                        >
                                            <i className="fas fa-redo me-2"></i>
                                            Submit More Grades
                                        </button>
                                        <button
                                            type="button"
                                            className="btn btn-primary"
                                            onClick={handleGoToCourses}
                                        >
                                            <i className="fas fa-arrow-right me-2"></i>
                                            Go to Courses
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div
                            className="modal-backdrop fade show"
                            style={{
                                backgroundColor: 'rgba(0,0,0,0.5)',
                                zIndex: 1040,
                                pointerEvents: 'none'
                            }}
                        ></div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Grades;

