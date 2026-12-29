import React, { useState } from "react";
import "./Admission.css";

function Admission() {

    const [student, setStudent] = useState({
        name: "",
        email: "",
        mobile: "",
        gender: "",
        course: "",
        address: ""
    });

    const [submitted, setSubmitted] = useState(false);

    function handleChange(e) {
        setStudent({
            ...student,
            [e.target.name]: e.target.value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();
        setSubmitted(true);
    }

    return (
        <div className="admission-container">

            <h1>Student Admission Form</h1>

            <form onSubmit={handleSubmit}>

                <label>Student Name</label>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={student.name}
                    onChange={handleChange}
                    required
                />

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={student.email}
                    onChange={handleChange}
                    required
                />

                <label>Mobile Number</label>
                <input
                    type="tel"
                    name="mobile"
                    placeholder="Enter mobile number"
                    value={student.mobile}
                    onChange={handleChange}
                    required
                />

                <label>Gender</label>
                <select
                    name="gender"
                    value={student.gender}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                </select>

                <label>Course</label>
                <select
                    name="course"
                    value={student.course}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select Course</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="React JS">React JS</option>
                    <option value="Full Stack Development">
                        Full Stack Development
                    </option>
                </select>

                <label>Address</label>
                <textarea
                    name="address"
                    placeholder="Enter your address"
                    value={student.address}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Submit Admission</button>

            </form>

            {submitted && (
                <div className="student-details">

                    <h2>Student Details</h2>

                    <p><b>Name:</b> {student.name}</p>
                    <p><b>Email:</b> {student.email}</p>
                    <p><b>Mobile:</b> {student.mobile}</p>
                    <p><b>Gender:</b> {student.gender}</p>
                    <p><b>Course:</b> {student.course}</p>
                    <p><b>Address:</b> {student.address}</p>

                </div>
            )}

        </div>
    );
}

export default Admission;