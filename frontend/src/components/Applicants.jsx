import moment from "moment";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ApplicantDataService from "./../api/ApplicantDataService";
import ResponseDataService from "./../api/ResponseDataService";

const Applicants = () => {

    const [applicants, setApplicants] = useState([]);
    const [message, setMessage] = useState(null);
    const navigator = useNavigate();

    const fetchApplicants = async () => {
        try {
          const res = await ApplicantDataService.retrieveAllApplicants();
          setApplicants(res.data);
        } catch (err) {
          console.error(err);
        }
      };
    
      useEffect(() => {
        fetchApplicants();          // initial load
      }, []);

    const deleteApplicantClicked = async (id) => {
        await ApplicantDataService.deleteApplicant(id);
        setMessage(`Delete of applicant ${id} successful`);
        // Refresh the list without causing a loop
        fetchApplicants();
      };

    const ShowApplicantClicked = (id) => {
        navigator(`/applicants/${id}`)
    }

    const replyClicked = async (applicantEmail, applicantId) => {
    console.log("Reply Clicked");
    console.log(`Retrieving former Response if exists for applicant with Email: ${applicantEmail} and ID: ${applicantId}`);

    try {
        const res = await ResponseDataService.retrieveResponse(applicantEmail);
        navigator(`/response/${applicantEmail}/${res.data.id}/${applicantId}`);
    } catch (err) {
        if (err.response?.status === 404) {
            // No former response exists — create a new one
            navigator(`/response/${applicantEmail}/new/${applicantId}`);
        } else {
            // Unexpected error
            console.error("Error retrieving response:", err);
            alert("Something went wrong while checking for a previous response.");
        }
    }
};

    return (
        <div>
            <div className="page-header">
                <div className="container">
                    <h1 className="display-5 mb-0">
                        <i className="fas fa-users me-3"></i>
                        Applicants Management
                    </h1>
                    <p className="lead mt-2">View and manage all applicants</p>
                </div>
            </div>
    
            <div className="container">
                {message && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        <i className="fas fa-check-circle me-2"></i>
                        {message}
                        <button type="button" className="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                )}
                
                <div className="card">
                    <div className="card-header bg-white">
                        <div className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">
                                <i className="fas fa-table me-2"></i>
                                All Applicants ({applicants.length})
                            </h5>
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
                        <div className="table-responsive">
                            <table className="table table-hover mb-0">
                                <thead className="table-light">
                                    <tr>
                                        <th><i className="fas fa-user me-1"></i>Name</th>
                                        <th><i className="fas fa-envelope me-1"></i>Email</th>
                                        <th><i className="fas fa-calendar me-1"></i>Birth</th>
                                        <th><i className="fas fa-venus-mars me-1"></i>Gender</th>
                                        <th><i className="fas fa-flag me-1"></i>Nationality</th>
                                        <th><i className="fas fa-graduation-cap me-1"></i>Degree</th>
                                        <th><i className="fas fa-briefcase me-1"></i>Apply For</th>
                                        <th><i className="fas fa-cogs me-1"></i>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {applicants.map(e => (
                                        <tr key={e.id}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <div className="avatar-sm bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2">
                                                        {e.firstName?.charAt(0)}{e.lastName?.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <div className="fw-semibold">{e.firstName} {e.lastName}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>{e.email}</td>
                                            <td>{e.birth ? moment(e.birth).format('MMM DD, YYYY') : "—"}</td>
                                            <td>
                                            <span className={`badge bg-${e.gender === 'Male' ? 'primary' : 'danger'}`}>

                                                    {e.gender || "—"}
                                                </span>
                                            </td>
                                            <td>{e.nationality || "—"}</td>
                                            <td>{e.degree || "—"}</td>
                                            <td>{e.applyFor || "—"}</td>
                                            <td>
                                                <div className="btn-group btn-group-sm">
                                                    <button 
                                                        className="btn btn-outline-info" 
                                                        onClick={() => ShowApplicantClicked(e.id)}
                                                        title="View Details"
                                                    >
                                                        <i className="fas fa-eye"></i>
                                                    </button>
                                                    <button 
                                                        className="btn btn-outline-success" 
                                                        onClick={() => replyClicked(e.email, e.id)}
                                                        title={!e.response ? "Reply" : "Edit Reply"}
                                                    >
                                                        <i className="fas fa-reply"></i>
                                                    </button>
                                                    <button 
                                                        className="btn btn-outline-danger" 
                                                        onClick={() => deleteApplicantClicked(e.id)}
                                                        title="Delete"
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
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Applicants;

