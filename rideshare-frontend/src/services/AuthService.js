import axios from 'axios'

const BASE_URL = "http://localhost:8080"

export const loginUser = (data) => {
    return axios.post(`${BASE_URL}/login`, data)
}

export const signupUser = (data) => {
    return axios.post(`${BASE_URL}/signup`, data)
}