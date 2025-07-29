import moment from "moment";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LogDataService from "../api/LogDataService";
import AuthenticationService from "../auth/AuthenticationService";

const Archive = () => {
    const [logs, setLogs] = useState([]);
    const [message, setMessage] = useState(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterType, setFilterType] = useState("all");
    const navigator = useNavigate();

    const fetchLogs = async () => {
        try {
            setLoading(true);
            const response = await LogDataService.retrieveAllLogs();
            setLogs(response.data);
        } catch (error) {
            console.error("Error fetching logs", error);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchLogs();
    }, [])

    const deleteLogClicked = async (id) => {
        if (window.confirm("Are you sure you want to delete this log?")) {
            try {
                await LogDataService.deleteLog(id);
                setMessage(`Log ${id} deleted successfully`);
                fetchLogs();
                setTimeout(() => setMessage(null), 3000);
            } catch (error) {
                console.error("Delete failed", error);
                setMessage("Failed to delete log");
            }
        }
    }

    const ShowApplicantClicked = (id) => {
        navigator(`/applicants/${id}`)
    }

    // Filter logs based on search and type
    const filteredLogs = logs.filter(log => {
        const matchesSearch = log.logType?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                             (log.applicant ? 
                              `${log.applicant.firstName} ${log.applicant.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) :
                              "Admin".toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesType = filterType === "all" || log.logType === filterType;
        
        return matchesSearch && matchesType;
    });

    // Get unique log types for filter
    const logTypes = [...new Set(logs.map(log => log.logType))];

    return (
        <div className="min-vh-100 bg-light">
            {/* Page Header */}
            <div className="page-header bg-primary text-white py-5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-md-8">
                            <h1 className="display-5 mb-0">
                                <i className="fas fa-archive me-3"></i>
                                Archive Management
                            </h1>
                            <p className="lead mt-2 mb-0">View and manage system logs</p>
                        </div>
                        <div className="col-md-4 text-md-end">
                            <div className="bg-dark bg-opacity-75 rounded p-3 border border-light">
                                <div className="d-flex align-items-center justify-content-md-end">
                                    <i className="fas fa-database fa-2x me-3 text-light"></i>
                                    <div>
                                        <div className="fw-bold fs-4 text-light">{logs.length}</div>
                                        <small className="text-light">Total Logs</small>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container py-5">
                {/* Success Message */}
                {message && (
                    <div className="alert alert-success alert-dismissible fade show" role="alert">
                        <i className="fas fa-check-circle me-2"></i>
                        {message}
                        <button type="button" className="btn-close" onClick={() => setMessage(null)}></button>
                    </div>
                )}

                {/* Search and Filter Controls */}
                <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <div className="input-group">
                                    <span className="input-group-text bg-light border-end-0">
                                        <i className="fas fa-search text-muted"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control border-start-0"
                                        placeholder="Search logs by type or maker..."
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="col-md-4">
                                <select
                                    className="form-select"
                                    value={filterType}
                                    onChange={(e) => setFilterType(e.target.value)}
                                >
                                    <option value="all">All Log Types</option>
                                    {logTypes.map(type => (
                                        <option key={type} value={type}>{type}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="col-md-2">
                                <button 
                                    className="btn btn-outline-secondary w-100"
                                    onClick={() => {
                                        setSearchTerm("");
                                        setFilterType("all");
                                    }}
                                >
                                    <i className="fas fa-undo me-1"></i>
                                    Reset
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logs Table */}
                <div className="card border-0 shadow-sm">
                    <div className="card-header bg-white border-bottom">
                        <div className="d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">
                                <i className="fas fa-list me-2 text-primary"></i>
                                System Logs
                            </h5>
                            <span className="badge bg-primary fs-6">
                                {filteredLogs.length} of {logs.length} logs
                            </span>
                        </div>
                    </div>
                    <div className="card-body p-0">
                        {loading ? (
                            <div className="text-center py-5">
                                <div className="spinner-border text-primary" role="status">
                                    <span className="visually-hidden">Loading...</span>
                                </div>
                                <p className="mt-3 text-muted">Loading logs...</p>
                            </div>
                        ) : filteredLogs.length === 0 ? (
                            <div className="text-center py-5">
                                <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                                <h5 className="text-muted">No logs found</h5>
                                <p className="text-muted">
                                    {searchTerm || filterType !== "all" 
                                        ? "Try adjusting your search or filter criteria" 
                                        : "No logs available in the system"}
                                </p>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table table-hover mb-0">
                                    <thead className="table-light">
                                        <tr>
                                            <th className="border-0 fw-bold">#</th>
                                            <th className="border-0 fw-bold">
                                                <i className="fas fa-tag me-2"></i>Log Type
                                            </th>
                                            <th className="border-0 fw-bold">
                                                <i className="fas fa-user me-2"></i>Maker
                                            </th>
                                            <th className="border-0 fw-bold">
                                                <i className="fas fa-calendar me-2"></i>Date Created
                                            </th>
                                            <th className="border-0 fw-bold text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {filteredLogs.map((log, index) => (
                                            <tr key={log.id} className="align-middle">
                                                <td className="fw-medium text-muted">
                                                    {index + 1}
                                                </td>
                                                <td>
                                                    <span className="badge bg-info bg-opacity-10 text-info px-3 py-2">
                                                        {log.logType}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-primary bg-opacity-10 rounded-circle d-flex align-items-center justify-content-center me-3" 
                                                             style={{width: '32px', height: '32px'}}>
                                                            <i className={`fas ${log.applicant ? 'fa-user' : 'fa-user-shield'} text-primary`}></i>
                                                        </div>
                                                        <div>
                                                            <div className="fw-medium">
                                                                {log.applicant 
                                                                    ? `${log.applicant.firstName} ${log.applicant.lastName}`
                                                                    : "Admin"
                                                                }
                                                            </div>
                                                            <small className="text-muted">
                                                                {log.applicant ? "Applicant" : "Administrator"}
                                                            </small>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td>
                                                    <div className="d-flex align-items-center">
                                                        <i className="fas fa-clock text-muted me-2"></i>
                                                        <span>{moment(log.dateCreated).format('MMM DD, YYYY')}</span>
                                                    </div>
                                                    <small className="text-muted d-block">
                                                        {moment(log.dateCreated).format('h:mm A')}
                                                    </small>
                                                </td>
                                                <td>
                                                    <div className="d-flex justify-content-center gap-2">
                                                        {log.applicant && (
                                                            <button 
                                                                className="btn btn-outline-info btn-sm"
                                                                onClick={() => ShowApplicantClicked(log.applicant.id)}
                                                                title="View Maker Info"
                                                            >
                                                                <i className="fas fa-eye"></i>
                                                            </button>
                                                        )}
                                                        <button 
                                                            className="btn btn-outline-danger btn-sm"
                                                            onClick={() => deleteLogClicked(log.id)}
                                                            title="Delete Log"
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
    );
}

export default Archive;




