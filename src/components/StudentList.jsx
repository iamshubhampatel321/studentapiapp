// Student List (READ + DELETE)
import React, { useEffect, useState } from "react";
import { getStudents, deleteStudent } from "../services/studentService";
import { Link } from "react-router-dom";

const StudentList = () => {
    const [students, setStudents] = useState([]);

    // Load students on component mount
    useEffect(() => {
        loadStudents();
    }, []);

    // Fetch and set students
    const loadStudents = async () => {
        const res = await getStudents();
        setStudents(res.data);
    };

    // Handle student deletion
    const handleDelete = async (id) => {
        if (window.confirm("Delete this student?")) {
            await deleteStudent(id);
            loadStudents();
        }
    };

    return (
        <div className="container mt-4">
            <h3 className="mb-3">Student List</h3>
            <Link to="/add" className="btn btn-primary mb-3">Add Student</Link>

            <table className="table table-bordered table-striped">
                <thead className="table-dark">
                    <tr>
                        <th>ID</th><th>Name</th><th>Email</th>
                        <th>Age</th><th>Course</th>
                        <th>College</th><th>Roll</th><th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((s) => (
                        <tr key={s.id}>
                            <td>{s.id}</td>
                            <td>{s.name}</td>
                            <td>{s.email}</td>
                            <td>{s.age}</td>
                            <td>{s.course}</td>
                            <td>{s.college_name}</td>
                            <td>{s.roll_number}</td>
                            <td>
                                <Link to={`/edit/${s.id}`} className="btn btn-warning btn-sm me-2">
                                    Edit
                                </Link>
                                <button
                                    onClick={() => handleDelete(s.id)}
                                    className="btn btn-danger btn-sm">
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default StudentList;
