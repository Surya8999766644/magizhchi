
import React from "react";
import "./student.css";

function Student(props) {

    function viewProfile() {
        alert("Welcome " + props.name);
    }

    return (
        <div className="student-card">

            <img src={props.image} alt={props.name} />

            <h2>{props.name}</h2>

            <h4>{props.department}</h4>

            <p>{props.college}</p>

            <h3>My Skills</h3>

            <p>{props.skills}</p>

            <button onClick={viewProfile}>
                View Profile
            </button>

        </div>
    );
}

export default Student;
