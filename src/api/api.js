import axios from 'axios';

const API_URL = 'http://localhost:8000/api/';

    export const login = (username, password) =>
    axios.post(`${API_URL}token/`, { username, password });

    export const register = (data) =>
    axios.post(`${API_URL}register/`, data);

    export const getBuses = (token) =>
    axios.get(`${API_URL}buses/`, { headers: { Authorization: `Bearer ${token}` } });

    export const getTrips = (token) =>
    axios.get(`${API_URL}trips/`, { headers: { Authorization: `Bearer ${token}` } });

    export const bookSeat = (token, bookingData) =>
    axios.post(`${API_URL}bookings/`, bookingData, { headers: { Authorization: `Bearer ${token}` } });

// Add more API calls as needed