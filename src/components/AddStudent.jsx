import React, { useState } from "react";
import { addStudent } from "../services/studentService";
import { useNavigate } from "react-router-dom";

const AddStudent = () => {
  // Initialize navigation and student state
  const navigate = useNavigate();
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
    course: "",
    college_name: "",
    roll_number: ""
  });

  // Handle input changes
  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    await addStudent(student);
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h3>Add Student</h3>
      <form onSubmit={handleSubmit} className="card p-3 shadow">
        {Object.keys(student).map((key) => (
          <input
            key={key}
            type="text"
            name={key}
            placeholder={key.replace("_", " ").toUpperCase()}
            className="form-control mb-2"
            onChange={handleChange}
          />
        ))}
        <button className="btn btn-success">Save</button>
      </form>
    </div>
  );
};

export default AddStudent;
