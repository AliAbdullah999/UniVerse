import { useParams } from "react-router-dom";
import moment from "moment";
import { useState } from "react";
import ApplicantDataService from "../api/ApplicantDataService";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Applicant = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [applicant, setApplicant] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        ApplicantDataService.retrieveApplicant(id)
            .then(response => {
                setApplicant({
                    firstName: response.data.firstName,
                    lastName: response.data.lastName,
                    email: response.data.email,
                    birth: moment(response.data.birth).format('YYYY-MM-DD'),
                    gender: response.data.gender,
                    nationality: response.data.nationality,
                    degree: response.data.degree,
                    applyFor: response.data.applyFor,
                    job: response.data.job,
                    aboutApplicant: response.data.aboutApplicant,
                    //Contact Details
                    address: response.data.address,
                    city: response.data.city,
                    mobile: response.data.mobile,
                    phone: response.data.phone,
                    hasMedicalCondition: response.data.hasMedicalCondition,
                    medicalConditions: response.data.medicalConditions,
                    hearAboutUsWays: response.data.hearAboutUsWays,
                    //Pass And Visa
                    passCountry: response.data.passCountry,
                    passNumber: response.data.passNumber,
                    passExpiry: response.data.passExpiry,
                    passDoc: response.data.passDoc,
                    visaType: response.data.visaType,
                    visaNumber: response.data.visaNumber,
                    visaExpiry: response.data.visaExpiry,
                    hasVisa: response.data.hasVisa,
                    //Course Selection
                    wishList: response.data.wishListStr,
                });
                setLoading(false);
            })
            .catch(error => {
                console.error("Error loading applicant:", error);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!applicant) {
        return <div>Applicant not found</div>;
    }

    return (
        <div>
            {/* ---------- PAGE HEADER ---------- */}
            <div className="page-header bg-gradient-info text-white py-4 mb-4">
                <div className="container">
                    <div className="d-flex align-items-center">
                        <div className="avatar-lg bg-white text-info rounded-circle d-flex align-items-center justify-content-center me-3">
                            <i className="fas fa-user-tie fa-2x"></i>
                        </div>
                        <div>
                            <h1 className="display-5 mb-0">{applicant.firstName} {applicant.lastName}</h1>
                            <p className="lead mb-0">
                                <i className="fas fa-envelope me-2"></i>
                                {applicant.email}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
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
                                        <label className="form-label fw-bold text-muted">First Name</label>
                                        <p className="mb-0">{applicant.firstName}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Last Name</label>
                                        <p className="mb-0">{applicant.lastName}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Birth Date</label>
                                        <p className="mb-0">
                                            <i className="fas fa-calendar me-1"></i>
                                            {applicant.birth}
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Gender</label>
                                        <p className="mb-0">
                                            <span className={`badge ${applicant.gender === 'Male' ? 'bg-primary' : 'bg-danger'}`}>
                                                <i className={`fas ${applicant.gender === 'Male' ? 'fa-mars' : 'fa-venus'} me-1`}></i>
                                                {applicant.gender}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Nationality</label>
                                        <p className="mb-0">
                                            <i className="fas fa-flag me-1"></i>
                                            {applicant.nationality}
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Current Job</label>
                                        <p className="mb-0">
                                            <i className="fas fa-briefcase me-1"></i>
                                            {applicant.job}
                                        </p>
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
                                        <p className="mb-0">
                                            <i className="fas fa-map-marker-alt me-1"></i>
                                            {applicant.address}
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">City</label>
                                        <p className="mb-0">{applicant.city}</p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Mobile</label>
                                        <p className="mb-0">
                                            <i className="fas fa-mobile-alt me-1"></i>
                                            {applicant.mobile}
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Phone</label>
                                        <p className="mb-0">
                                            <i className="fas fa-phone me-1"></i>
                                            {applicant.phone}
                                        </p>
                                    </div>
                                    {applicant.hasMedicalCondition && (
                                        <div className="col-12">
                                            <label className="form-label fw-bold text-muted">Medical Conditions</label>
                                            <div>
                                                {applicant.medicalConditions.map(condition => (
                                                    <span key={condition} className="badge bg-warning me-1">
                                                        <i className="fas fa-exclamation-triangle me-1"></i>
                                                        {condition}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-muted">How did you hear about us?</label>
                                        <div>
                                            {applicant.hearAboutUsWays.map(way => (
                                                <span key={way} className="badge bg-light text-dark border me-1">
                                                    {way}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ---------- ACADEMIC INFO ---------- */}
                <div className="row mb-4">
                    <div className="col-lg-6 mb-3">
                        <div className="card shadow border-0">
                            <div className="card-header bg-success text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-graduation-cap me-2"></i>
                                    Academic Information
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="row g-3">
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Current Degree</label>
                                        <p className="mb-0">
                                            <span className="badge bg-success">
                                                <i className="fas fa-certificate me-1"></i>
                                                {applicant.degree}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="col-6">
                                        <label className="form-label fw-bold text-muted">Applied For</label>
                                        <p className="mb-0">
                                            <span className="badge bg-primary">
                                                <i className="fas fa-arrow-up me-1"></i>
                                                {applicant.applyFor}
                                            </span>
                                        </p>
                                    </div>
                                    <div className="col-12">
                                        <label className="form-label fw-bold text-muted">About Applicant</label>
                                        <div className="bg-light p-3 rounded">
                                            <p className="mb-0 fst-italic">"{applicant.aboutApplicant}"</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-6 mb-3">
                        <div className="card shadow border-0">
                            <div className="card-header bg-secondary text-white">
                                <h5 className="mb-0">
                                    <i className="fas fa-list me-2"></i>
                                    Wishlist Courses
                                </h5>
                            </div>
                            <div className="card-body">
                                {applicant.wishList && applicant.wishList.length > 0 ? (
                                    applicant.wishList.map((course, index) => (
                                        <div key={index} className="mb-2">
                                            <span className="badge bg-light text-dark border text-wrap w-100 overflow-hidden text-truncate d-inline-block" style={{ maxWidth: '100%' }}>
                                                <i className="fas fa-book me-1"></i>
                                                {course}
                                            </span>

                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center text-muted">
                                        <i className="fas fa-inbox fa-2x mb-2"></i>
                                        <p className="mb-0">No courses in wishlist</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ---------- PASSPORT & VISA ---------- */}
                <div className="row mb-4">
                    <div className="col-12">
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
                                        <p className="mb-0">
                                            <i className="fas fa-flag me-1"></i>
                                            {applicant.passCountry}
                                        </p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold text-muted">Passport Number</label>
                                        <p className="mb-0">
                                            <i className="fas fa-id-card me-1"></i>
                                            {applicant.passNumber}
                                        </p>
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold text-muted">Passport Expiry</label>
                                        <p className="mb-0">
                                            <i className="fas fa-calendar-times me-1"></i>
                                            {moment(applicant.passExpiry).format('MMM DD, YYYY')}
                                        </p>
                                    </div>
                                </div>

                                {applicant.hasVisa ? (
                                    <div className="row g-3 mt-2 pt-3 border-top">
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Type</label>
                                            <p className="mb-0">
                                                <span className="badge bg-success">
                                                    <i className="fas fa-check-circle me-1"></i>
                                                    {applicant.visaType}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Number</label>
                                            <p className="mb-0">{applicant.visaNumber}</p>
                                        </div>
                                        <div className="col-md-4">
                                            <label className="form-label fw-bold text-muted">Visa Expiry</label>
                                            <p className="mb-0">
                                                <i className="fas fa-calendar-times me-1"></i>
                                                {moment(applicant.visaExpiry).format('MMM DD, YYYY')}
                                            </p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="alert alert-warning mt-3 mb-0">
                                        <i className="fas fa-exclamation-triangle me-2"></i>
                                        Applicant doesn't have a visa for Germany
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

export default Applicant;

