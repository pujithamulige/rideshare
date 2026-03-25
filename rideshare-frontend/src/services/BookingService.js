import axios from 'axios'

const BASE_URL = "http://localhost:8080"

export const saveBooking = (data) => {
    return axios.post(`${BASE_URL}/saveBooking`, data)
}

export const deleteBooking = (id) => {
    return axios.delete(`${BASE_URL}/deleteBooking/${id}`)
}

export const getAllBookings = () => {
    return axios.get(`${BASE_URL}/booking/all`)
}