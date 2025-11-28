import { useParams } from "react-router-dom";
import moment from "moment";
import { useState } from "react";

import StudentDataService from "../api/StudentDataService";
import ApplicantDataService from "../api/ApplicantDataService";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Student = () => {
    const { id } = useParams();
    const [loading, setLoading] = useState(true);
    const [student, setStudent] = useState({
        id: id,
        firstName: '',
        lastName: '',
        email: '',
        birth: moment(new Date()).format('YYYY-MM-DD'),
        gender: '',
        nationality: '',
        degree: '',
        applyFor: '',
        job: '',
        aboutStudent: '',
        //Conact Details
        address: '',
        city: '',
        mobile: '',
        phone: '',
        hasMedicalCondition: false,
        medicalConditions: ["1"],
        hearAboutUsWays: ["1"],
        //Pass And Visa
        passCountry: '',
        passNumber: '',
        passExpiry: undefined,
        passDoc: undefined,
        visaNumber: '',
        visaExpiry: undefined,
        hasVisa: false,
        //Course Selection
        wishList: [],
        //Students credentials
        stID: '',
        grades: ["1"],
        entranceYear: undefined,
        unitsPassed: 0,
        limited: false,
        gpa: 0,
    });

    useEffect(() => {
        console.log("Student: ", student)
        StudentDataService.retrieveStudent(id)
            .then(response => {
                const studentData = response.data;
                console.log("Student data:", studentData);

                // Fetch full applicant data using applicantId
                return ApplicantDataService.retrieveApplicant(studentData.applicantId)
                    .then(applicantResponse => {
                        setStudent({
                            // Student-specific fields from backend
                            stID: studentData.stID,
                            entranceYear: studentData.entranceYear,
                            unitsPassed: studentData.unitsPassed,
                            limited: studentData.limited,
                            gpa: studentData.gpa,
                            gradesMap: studentData.gradesMap,

                            // Applicant fields
                            firstName: applicantResponse.data.firstName,
                            lastName: applicantResponse.data.lastName,
                            email: applicantResponse.data.email,
                            birth: moment(applicantResponse.data.birth).format('YYYY-MM-DD'),
                            gender: applicantResponse.data.gender,
                            nationality: applicantResponse.data.nationality,
                            degree: applicantResponse.data.degree,
                            applyFor: applicantResponse.data.applyFor,
                            job: applicantResponse.data.job,
                            aboutStudent: applicantResponse.data.aboutApplicant,
                            //Contact Details
                            address: applicantResponse.data.address,
                            city: applicantResponse.data.city,
                            mobile: applicantResponse.data.mobile,
                            phone: applicantResponse.data.phone,
                            hasMedicalCondition: applicantResponse.data.hasMedicalCondition,
                            medicalConditions: applicantResponse.data.medicalConditions,
                            hearAboutUsWays: applicantResponse.data.hearAboutUsWays,
                            //Pass And Visa
                            passCountry: applicantResponse.data.passCountry,
                            passNumber: applicantResponse.data.passNumber,
                            passExpiry: applicantResponse.data.passExpiry,
                            passDoc: applicantResponse.data.passDoc,
                            visaType: applicantResponse.data.visaType,
                            visaNumber: applicantResponse.data.visaNumber,
                            visaExpiry: applicantResponse.data.visaExpiry,
                            hasVisa: applicantResponse.data.hasVisa,

                        });
                        setLoading(false);
                    });
            })
            .catch(error => {
                console.error("Error loading student:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div>
            {/* ---------- PAGE HEADER ---------- */}
            <div className="page-header bg-gradient-primary text-white py-4 mb-4">
                <div className="container">
                    <div className="d-flex align-items-center">
                        <div className="avatar-lg bg-white text-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                            <i className="fas fa-user-graduate fa-2x"></i>
                        </div>
                        <div>
                            <h1 className="display-5 mb-0">{student.firstName} {student.lastName}</h1>
                            <p className="lead mb-0">Student ID: {student.stID}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* ---------- STUDENT ACADEMIC INFO (FIRST) ---------- */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="card shadow-lg border-0">
                            <div className="card-header bg-success text-white">
                                <h4 className="mb-0">
                                    <i className="fas fa-graduation-cap me-2"></i>
                                    Academic Information
                                </h4>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-3">
                                        <div className="text-center p-3 bg-light rounded">
                                            <h3 className="text-success mb-1">{student.gpa}</h3>
                                            <small className="text-muted">GPA</small>
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="text-center p-3 bg-light rounded">
                                            <h3 className="text-info mb-1">{student.unitsPassed}</h3>
                                            <small className="text-muted">Units Passed</small>
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="text-center p-3 bg-light rounded">
                                            <h3 className="text-primary mb-1">
                                                {student.entranceYear ? moment(student.entranceYear).format('YYYY') : 'N/A'}
                                            </h3>
                                            <small className="text-muted">Entrance Year</small>
                                        </div>
                                    </div>
                                    <div className="col-md-3">
                                        <div className="text-center p-3 bg-light rounded">
                                            <span className={`badge fs-6 ${student.limited ? 'bg-warning' : 'bg-success'}`}>
                                                {student.limited ? 'Limited' : 'Regular'}
                                            </span>
                                            <div><small className="text-muted">Status</small></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                                    {student.gradesMap && Object.keys(student.gradesMap).length > 0 && (
                        <div className="row mb-4">
                            <div className="col-12">
                                <div className="card shadow border-0">
                                    <div className="card-header bg-info text-white">
                                        <h5 className="mb-0">
                                            <i className="fas fa-list-ol me-2"></i>
                                            Grades
                                        </h5>
                                    </div>
                                    <div className="card-body p-0">
                                        <div className="table-responsive">
                                            <table className="table table-hover mb-0">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th>Course</th>
                                                        <th>Semester</th>
                                                        <th>Grade</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {Object.entries(student.gradesMap).map(([course, semestersObj]) =>
                                                        Object.entries(semestersObj).map(([semester, grade]) => (
                                                            <tr key={course + semester}>
                                                                <td>{course}</td>
                                                                <td>{semester}</td>
                                                                <td>
                                                                    <span className={`badge ${grade >= 10 ? 'bg-success' : 'bg-danger'}`}>
                                                                        {grade}/20
                                                                    </span>
                                                                </td>
                                                            </tr>
                                                        ))
                                                    )}
                                                </tbody>
                                            </table>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                {/* ---------- PERSONAL & CONTACT INFO ---------- */}
                <div className="row mb-4">
                    <div className="col-lg-6 mb-3">
                        <div className="card shadow border-0 h-100">
                            <div className="card-header bg-primary text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-user me-2"></i>
                                    Personal Information
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Email</label>
                                        <p className="mb-0">{student.email}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Birth Date</label>
                                        <p className="mb-0">{student.birth}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Gender</label>
                                        <p className="mb-0">
                                            <span className={`badge ${student.gender === 'Male' ? 'bg-primary' : 'bg-danger'}`}>
                                                {student.gender}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Nationality</label>
                                        <p className="mb-0">{student.nationality}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Degree</label>
                                        <p className="mb-0">{student.degree}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Applied For</label>
                                        <p className="mb-0">{student.applyFor}</p>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-muted">About Student</label>
                                        <p className="mb-0">{student.aboutStudent}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 mb-3">
                        <div className="card shadow border-0 h-100">
                            <div className="card-header bg-info text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-address-book me-2"></i>
                                    Contact Details
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-muted">Address</label>
                                        <p className="mb-0">{student.address}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">City</label>
                                        <p className="mb-0">{student.city}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Mobile</label>
                                        <p className="mb-0">
                                            <i className="fas fa-mobile-alt me-1"></i>
                                            {student.mobile}
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Phone</label>
                                        <p className="mb-0">
                                            <i className="fas fa-phone me-1"></i>
                                            {student.phone}
                                        </p>
                                    </div>
                                    {student.hasMedicalCondition && (
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-muted">Medical Conditions</label>
                                            <div>
                                                {student.medicalConditions.map(condition => (
                                                    <span key={condition} className="badge bg-warning me-1">
                                                        {condition}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ---------- PASSPORT & VISA-----------*/}
                <div className="row mb-4">
                    <div className="col-lg-12 mb-3">
                        <div className="card shadow border-0">
                            <div className="card-header bg-warning text-dark">
                                <h5 className="mb-0">
                                    <i className="fas fa-passport me-2"></i>
                                    Passport & Visa Details
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold text-muted">Passport Country</label>
                                        <p className="mb-0">{student.passCountry}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold text-muted">Passport Number</label>
                                        <p className="mb-0">{student.passNumber}</p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold text-muted">Passport Expiry</label>
                                        <p className="mb-0">{moment(student.passExpiry).format('MMM DD, YYYY')}</p>
                                    </div>
                                </div>

                                {student.hasVisa ? (
                                    <div className="row g-3 mt-2 pt-3 border-top">
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Type</label>
                                            <p className="mb-0">{student.visaType}</p>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Number</label>
                                            <p className="mb-0">{student.visaNumber}</p>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Expiry</label>
                                            <p className="mb-0">{moment(student.visaExpiry).format('MMM DD, YYYY')}</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="alert alert-info mt-3 mb-0">
                                        <i className="fas fa-info-circle me-2"></i>
                                        Student doesn't have a visa for Germany
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Student;
