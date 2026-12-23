
import React from "react";
import Student from "./components/student.jsx";
import "./App.css";

function App() {

    return (
        <div className="container">

            <h1>STUDENT PROFILE CARD</h1>

            <div className="student-container">

                <Student
                    name="Surya"
                    department="bsc aiml"
                    college="Rathinam college of arts and science"
                    skills="HTML, CSS, JavaScript, React, Java"
                    image="https://i.pinimg.com/736x/41/6d/18/416d183b2a4cbb475162d0654c47970c.jpg"
                />

              

            </div>

        </div>
    );
}

export default App;
