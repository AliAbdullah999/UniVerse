import axios from "axios";

const API_BASE_URL = "http://localhost:8080/applicants";

class ApplicantDataService {

    retrieveAllApplicants() {
        return axios.get(API_BASE_URL);
    }

    retrieveApplicant(email) {
        return axios.get(`${API_BASE_URL}/${email}`);
    }

    deleteApplicant(email) {
        return axios.delete(`${API_BASE_URL}/${email}`);
    }

    updateApplicant(email, applicant) {
        return axios.put(`${API_BASE_URL}/${email}`, applicant);
    }

    createApplicant(applicant) {
        return axios.post(API_BASE_URL, applicant);
    }
}

export default new ApplicantDataService();
