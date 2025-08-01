import moment from "moment";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ResponseDataService from "../api/ResponseDataService";
import AuthenticationService from "../auth/AuthenticationService";

const Responses = () => {

    const [Responses, setResponses] = useState([]);
    const [message, setMessage] = useState(null);
    const navigator = useNavigate();

    const fetchResponses = async () => {
        try {
            const allResponses = await ResponseDataService.retrieveAllResponses();
            setResponses(allResponses.data);
            console.log("All responses",allResponses.data);
        } catch (error) {
            console.error("Error fetching responses", error);
        }
    }
    
    useEffect(() => {
        fetchResponses();
    }, [])

    const deleteResponseClicked = async (id) => {
        /* let username = AuthenticationService.getLoggedInUserName(); */
        try {
            await ResponseDataService.deleteResponse(id);
            setMessage(`Delete of Response ${id} succesfull`)
        } catch (error) {
            console.error("Delete failed", error);
        }
    }

    const ShowApplicantClicked = (id) => {
        navigator(`/applicants/${id}`)
    }

    const editResponseClicked = (applicantEmail, responseId, applicantId) => {
        navigator(`/response/${applicantEmail}/${responseId}/${applicantId}`)
    }

    return (
        <div className="min-vh-100 bg-light py-4">
            {/* Page Header */}
            <div className="container mb-4">
                <div className="row">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg">
                            <div className="card-body p-4 bg-dark text-white rounded">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <h1 className="mb-1 fw-bold text-white">
                                            <i className="fas fa-reply me-2"></i>
                                            Application Responses
                                        </h1>
                                        <p className="mb-0 fs-5 text-white opacity-75">
                                            View and manage all application responses
                                        </p>
                                    </div>
                                    <div className="d-flex gap-2">
                                        <button className="btn btn-light btn-lg shadow">
                                            <i className="fas fa-download me-2"></i>
                                            Export
                                        </button>
                                        <button className="btn btn-outline-light btn-lg">
                                            <i className="fas fa-filter me-2"></i>
                                            Filter
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container">
                {/* Success Message */}
                {message && (
                    <div className="alert alert-success alert-dismissible fade show shadow-sm mb-4" role="alert">
                        <div className="d-flex align-items-center">
                            <i className="fas fa-check-circle me-2 fa-lg"></i>
                            <div>
                                <strong>Success!</strong> {message}
                            </div>
                        </div>
                        <button type="button" className="btn-close" data-bs-dismiss="alert"></button>
                    </div>
                )}

                {/* Responses Table */}
                <div className="row">
                    <div className="col-12">
                        <div className="card border-0 shadow-lg">
                            <div className="card-header bg-white border-bottom py-3">
                                <div className="d-flex justify-content-between align-items-center">
                                    <h4 className="mb-0 text-dark fw-bold">
                                        <i className="fas fa-table me-2 text-dark"></i>
                                        All Responses ({Responses.length})
                                    </h4>
                                    <div className="d-flex gap-2">
                                        <span className="badge bg-success fs-6 px-3 py-2">
                                            <i className="fas fa-check me-1"></i>
                                            {Responses.filter(r => r.accepted).length} Accepted
                                        </span>
                                        <span className="badge bg-danger fs-6 px-3 py-2">
                                            <i className="fas fa-times me-1"></i>
                                            {Responses.filter(r => !r.accepted).length} Rejected
                                        </span>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="card-body p-0">
                                {Responses.length === 0 ? (
                                    <div className="text-center py-5">
                                        <i className="fas fa-inbox fa-4x text-muted mb-3"></i>
                                        <h4 className="text-muted fw-bold">No responses found</h4>
                                        <p className="text-muted mb-0">Responses will appear here once applications are reviewed</p>
                                    </div>
                                ) : (
                                    <div className="table-responsive">
                                        <table className="table table-hover mb-0">
                                            <thead className="table-light">
                                                <tr>
                                                    <th className="fw-bold text-dark">
                                                        <i className="fas fa-user me-1"></i>
                                                        Applicant
                                                    </th>
                                                    <th className="fw-bold text-dark">
                                                        <i className="fas fa-check-circle me-1"></i>
                                                        Status
                                                    </th>
                                                    <th className="fw-bold text-dark">
                                                        <i className="fas fa-comment me-1"></i>
                                                        Response Text
                                                    </th>
                                                    <th className="fw-bold text-dark">
                                                        <i className="fas fa-calendar me-1"></i>
                                                        Date Created
                                                    </th>
                                                    <th className="fw-bold text-dark text-center">
                                                        <i className="fas fa-cogs me-1"></i>
                                                        Actions
                                                    </th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {Responses.map(e => (
                                                    <tr key={e.id} className="align-middle">
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3" 
                                                                     style={{width: '40px', height: '40px'}}>
                                                                    <i className="fas fa-user"></i>
                                                                </div>
                                                                <div>
                                                                    <div className="fw-bold text-dark">
                                                                        {e.applicant.firstName + ' ' + e.applicant.lastName}
                                                                    </div>
                                                                    <small className="text-muted">{e.applicant.email}</small>
                                                                </div>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <span className={`badge fs-6 px-3 py-2 ${e.accepted ? 'bg-success' : 'bg-danger'}`}>
                                                                <i className={`fas ${e.accepted ? 'fa-check' : 'fa-times'} me-1`}></i>
                                                                {e.accepted ? "Accepted" : "Rejected"}
                                                            </span>
                                                        </td>
                                                        <td>
                                                            <div className="text-truncate" style={{maxWidth: '250px'}} title={e.responseText}>
                                                                {e.responseText}
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex align-items-center">
                                                                <i className="fas fa-calendar-alt text-muted me-2"></i>
                                                                <span className="text-dark fw-medium">
                                                                    {moment(e.dateCreated).format('MMM DD, YYYY')}
                                                                </span>
                                                            </div>
                                                        </td>
                                                        <td>
                                                            <div className="d-flex justify-content-center gap-1">
                                                                <button 
                                                                    className="btn btn-outline-info btn-sm" 
                                                                    onClick={() => ShowApplicantClicked(e.applicant.id)}
                                                                    title="View Applicant Details"
                                                                >
                                                                    <i className="fas fa-eye"></i>
                                                                </button>
                                                                <button 
                                                                    className="btn btn-outline-primary btn-sm" 
                                                                    onClick={() => editResponseClicked(e.applicant.email, e.id, e.applicant.id)}
                                                                    title="Edit Response"
                                                                >
                                                                    <i className="fas fa-edit"></i>
                                                                </button>
                                                                <button 
                                                                    className="btn btn-outline-danger btn-sm" 
                                                                    onClick={() => deleteResponseClicked(e.id)}
                                                                    title="Delete Response"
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

                {/* Statistics Cards */}
                <div className="row mt-4">
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm bg-success text-white">
                            <div className="card-body text-center p-4">
                                <i className="fas fa-check-circle fa-3x mb-3"></i>
                                <h3 className="fw-bold">{Responses.filter(r => r.accepted).length}</h3>
                                <p className="mb-0">Accepted Applications</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm bg-danger text-white">
                            <div className="card-body text-center p-4">
                                <i className="fas fa-times-circle fa-3x mb-3"></i>
                                <h3 className="fw-bold">{Responses.filter(r => !r.accepted).length}</h3>
                                <p className="mb-0">Rejected Applications</p>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="card border-0 shadow-sm bg-info text-white">
                            <div className="card-body text-center p-4">
                                <i className="fas fa-reply fa-3x mb-3"></i>
                                <h3 className="fw-bold">{Responses.length}</h3>
                                <p className="mb-0">Total Responses</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Responses;


