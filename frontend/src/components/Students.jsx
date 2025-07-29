import moment from "moment";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentDataService from "../api/StudentDataService";

const Students = () => {
    const [students, setStudents] = useState([]);
    const [message, setMessage] = useState(null);
    const navigator = useNavigate();

    const fetchStudents = async () => {
        try {
            const response = await StudentDataService.retrieveAllStudents();
            setStudents(response.data);
            console.log("Students", response.data);
        } catch (error) {
            console.error("Error fetching students", error);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []); // ✅ Runs once on mount

    const deleteStudentClicked = async (id) => {
        try {
            await StudentDataService.deleteStudent(id);
            setMessage(`Delete of student ${id} successful`);
            fetchStudents(); // ✅ Refresh the list
        } catch (error) {
            console.error("Delete failed", error);
        }
    };

    const showStudentClicked = (id) => {
        navigator(`/students/${id}`);
    };


    return (
        <div>
          {/* ---------- PAGE HEADER ---------- */}
          <div className="page-header">
            <div className="container">
              <h1 className="display-5 mb-0">
                <i className="fas fa-user-graduate me-3"></i>
                Students Management
              </h1>
              <p className="lead mt-2">View and manage all students</p>
            </div>
          </div>
    
          {/* ---------- MAIN CONTAINER ---------- */}
          <div className="container">
            {message && (
              <div
                className="alert alert-success alert-dismissible fade show"
                role="alert"
              >
                <i className="fas fa-check-circle me-2"></i>
                {message}
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="alert"
                ></button>
              </div>
            )}
    
            {/* ---------- CARD ---------- */}
            <div className="card">
              <div className="card-header bg-white">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">
                    <i className="fas fa-table me-2"></i>
                    All Students ({students.length})
                  </h5>
    
                  {/* optional export / filter buttons */}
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
    
              {/* ---------- TABLE ---------- */}
              <div className="card-body p-0">
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>
                          <i className="fas fa-id-card me-1"></i>ID
                        </th>
                        <th>
                          <i className="fas fa-user me-1"></i>Name
                        </th>
                        <th>
                          <i className="fas fa-envelope me-1"></i>Email
                        </th>
                        <th>
                          <i className="fas fa-chart-line me-1"></i>GPA
                        </th>
                        <th>
                          <i className="fas fa-calendar me-1"></i>Birth
                        </th>
                        <th>
                          <i className="fas fa-calendar-plus me-1"></i>Entrance
                        </th>
                        <th>
                          <i className="fas fa-venus-mars me-1"></i>Gender
                        </th>
                        <th>
                          <i className="fas fa-graduation-cap me-1"></i>Units
                        </th>
                        <th>
                          <i className="fas fa-flag me-1"></i>Nationality
                        </th>
                        <th>
                          <i className="fas fa-cogs me-1"></i>Actions
                        </th>
                      </tr>
                    </thead>
    
                    <tbody>
                      {students.map((e) => (
                        <tr key={e.id}>
                          {/* ID */}
                          <td>{e.stID || e.applicantId}</td>
    
                          {/* NAME with avatar chip */}
                          <td>
                            <div className="d-flex align-items-center">
                              <div className="avatar-sm bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2">
                                {e.firstName?.charAt(0)}
                                {e.lastName?.charAt(0)}
                              </div>
                              <div className="fw-semibold">
                                {e.firstName} {e.lastName}
                              </div>
                            </div>
                          </td>
    
                          {/* EMAIL */}
                          <td>{e.email}</td>
    
                          {/* GPA */}
                          <td>{e.gpa ?? "—"}</td>
    
                          {/* BIRTH */}
                          <td>
                            {e.birth ? moment(e.birth).format("MMM DD, YYYY") : "—"}
                          </td>
    
                          {/* ENTRANCE YEAR */}
                          <td>
                            {e.entranceYear
                              ? moment(e.entranceYear).format("YYYY")
                              : "—"}
                          </td>
    
                          {/* GENDER badge */}
                          <td>
                            <span
                              className={`badge bg-${
                                e.gender === "Male" ? "primary" : "danger"
                              }`}
                            >
                              {e.gender || "—"}
                            </span>
                          </td>
    
                          {/* UNITS PASSED */}
                          <td>{e.unitsPassed ?? "—"}</td>
    
                          {/* NATIONALITY */}
                          <td>{e.nationality || "—"}</td>
    
                          {/* ACTION BUTTONS */}
                          <td>
                            <div className="btn-group btn-group-sm">
                              <button
                                className="btn btn-outline-info"
                                onClick={() => showStudentClicked(e.stID)}
                                title="View Details"
                              >
                                <i className="fas fa-eye"></i>
                              </button>
                              <button
                                className="btn btn-outline-danger"
                                onClick={() => deleteStudentClicked(e.stID)}
                                title="Delete"
                              >
                                <i className="fas fa-trash"></i>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
    
                      {/* empty‑state */}
                      {students.length === 0 && (
                        <tr>
                          <td colSpan="10" className="text-center py-4">
                            No students found.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
};

export default Students;
