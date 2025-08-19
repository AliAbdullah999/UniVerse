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
    const navigator = useNavigate();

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
        console.log("values", values);

        try {
            let createdSemester = {
                semesterName: values.semester,
            }
            console.log("Created Semester", createdSemester)
            let createdLog = {
                logType: 'add Semester',
                dateCreated: new Date(),
            }
            console.log("Created Log", createdLog)
            // Wait for semester creation to complete
            const semesterResponse = await SemesterDataService.createSemester(createdSemester);
            console.log("Semester Response", semesterResponse);
            const actualSemesterId = semesterResponse.data;
            console.log("Actual Semester ID", actualSemesterId);
            setSemesterId(actualSemesterId);

            await LogDataService.createLog(createdLog, "add Semester");
            console.log("Log created");

            // Convert student list to map: { "1010": 17.5, "1022": 18.0 }
            let gradesMap = {};
            students.forEach(st => {
                gradesMap[st.stId] = parseFloat(st.grade);
            });
            console.log("Grades Map", gradesMap);
            let createdGrades = {
                courseId: values.courseId,
                semesterId: actualSemesterId, // Use the actual semester ID
                grades: gradesMap
            }
            console.log("Created Grades", createdGrades);

            let createdLogGrades = {
                logType: 'add Grades',
                dateCreated: new Date(),
            }
            console.log("Created Log Grades", createdLogGrades);
            await GradesDataService.createGrades(createdGrades);
            console.log("Grades created");
            await LogDataService.createLog(createdLogGrades, "add Grades");
            console.log("Log created");
            navigate('/courses');

        } catch (error) {
            console.error("Error submitting grades:", error);
        }
    }

    return (
        <div className="min-vh-100 bg-light py-4">
            {/* ---------- PAGE HEADER ---------- */}
            <div className="container mb-4">
                <div className="row">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-4 bg-success text-white rounded">
                                <div className="d-flex align-items-center">
                                    <div className="bg-white text-success rounded-circle d-flex align-items-center justify-content-center me-3"
                                        style={{ width: '60px', height: '60px' }}>
                                        <i className="fas fa-chart-line fa-2x"></i>
                                    </div>
                                    <div>
                                        <h1 className="mb-1 fw-bold">Add Student Grades</h1>
                                        <p className="mb-0 fs-5">Record grades for students in a specific course and semester</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-10">
                        <div className="card shadow-lg border-0">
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
                                                    onClick={() => navigate('/courses')}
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
                </div>
            </div>
        </div>
    );
};

export default Grades;

