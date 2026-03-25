import axios from 'axios'

const BASE_URL = "http://localhost:8080"

export const getAllRoutes = () => {
    return axios.get(`${BASE_URL}/route`)
}

export const getRouteById = (id) => {
    return axios.get(`${BASE_URL}/route/${id}`)
}

export const addRoute = (data) => {
    return axios.post(`${BASE_URL}/admin/addRoutes`, data)
}

export const editRoute = (id, data) => {
    return axios.put(`${BASE_URL}/admin/editRoutes/${id}`, data)
}

export const deleteRoute = (id) => {
    return axios.delete(`${BASE_URL}/admin/deleteRoutes/${id}`)
}