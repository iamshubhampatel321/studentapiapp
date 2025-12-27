import axios from "axios";

const API_URL = "https://myapi-8hp3.onrender.com/api/students/";

// Fetch all students
export const getStudents = () => axios.get(API_URL);

// Fetch a student by ID
export const getStudentById = (id) => axios.get(`${API_URL}${id}/`);

// Add a new student
export const addStudent = (data) => axios.post(API_URL, data);

// Update a student by ID
export const updateStudent = (id, data) => axios.put(`${API_URL}${id}/`, data);
// Delete a student by ID
export const deleteStudent = (id) => axios.delete(`${API_URL}${id}/`);
