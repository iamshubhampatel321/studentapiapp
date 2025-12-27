import React, { useEffect, useState } from "react";
import { getStudentById, updateStudent } from "../services/studentService";
import { useNavigate, useParams } from "react-router-dom";

const EditStudent = () => {
    // Get student ID from URL and initialize state
    const { id } = useParams();
    const navigate = useNavigate();
    const [student, setStudent] = useState({});

    // Load student data on component mount
    useEffect(() => {
        loadStudent();
    }, []);

    // Fetch student data by ID
    const loadStudent = async () => {
        const res = await getStudentById(id);
        setStudent(res.data);
    };

    // Handle input changes
    const handleChange = (e) => {
        setStudent({ ...student, [e.target.name]: e.target.value });
    };

    // Handle form submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateStudent(id, student);
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h3>Edit Student</h3>
            <form onSubmit={handleSubmit} className="card p-3 shadow">
                {Object.keys(student).map((key) => (
                    key !== "id" && (
                        <input
                            key={key}
                            type="text"
                            name={key}
                            value={student[key] || ""}
                            className="form-control mb-2"
                            onChange={handleChange}
                        />
                    )
                ))}
                <button className="btn btn-primary">Update</button>
            </form>
        </div>
    );
};

export default EditStudent;
