import axios from "axios"

class GradesDataService {

    constructor() {
        this.baseUrl = 'http://localhost:8080/grades';
    }

    retrieveAllGrades() {
        return axios.get(`${this.baseUrl}`);
    }

    retrieveGrades(id) {
        return axios.get(`${this.baseUrl}/${id}`);
    }

    deleteGrades(id) {
        return axios.delete(`${this.baseUrl}/${id}`);   
    }

    updateGrades(id, grade) {
        return axios.put(`${this.baseUrl}/${id}`, grade);
    }

    createGrades(grade) {
        return axios.post(`${this.baseUrl}`, grade);
    }

}

export default new GradesDataService()