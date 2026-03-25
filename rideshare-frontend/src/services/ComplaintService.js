import axios from 'axios'

const BASE_URL = "http://localhost:8080"

export const saveComplaint = (data) => {
    return axios.post(`${BASE_URL}/complaint/save`, data)
}

export const getAllComplaints = () => {
    return axios.get(`${BASE_URL}/complaint/all`)
}