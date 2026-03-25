import axios from 'axios'

const BASE_URL = "http://localhost:8080"

export const getAllEmployees = () => {
    return axios.get(`${BASE_URL}/admin/getEmployee`)
}

export const getEmployeeById = (id) => {
    return axios.get(`${BASE_URL}/admin/getEmployeeById/${id}`)
}

export const saveEmployee = (data) => {
    return axios.post(`${BASE_URL}/admin/saveEmployee`, data)
}

export const editEmployee = (id, data) => {
    return axios.put(`${BASE_URL}/admin/editEmployee/${id}`, data)
}

export const deleteEmployee = (id) => {
    return axios.delete(`${BASE_URL}/admin/delete/${id}`)
}