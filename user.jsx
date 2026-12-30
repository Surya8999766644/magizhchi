import React, { useState, useEffect } from "react";
import "./User.css";

function User() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {
                setUsers(data);
            })
            .catch(error => {
                console.log("Error:", error);
            });

    }, []);

    return (
        <div className="user-container">

            <h1>User List Application</h1>

            <div className="user-list">

                {users.map((user) => (

                    <div className="user-card" key={user.id}>

                        <h2>{user.name}</h2>

                        <p><b>Email:</b> {user.email}</p>

                        <p><b>Phone:</b> {user.phone}</p>

                    </div>

                ))}

            </div>

        </div>
    );
}

export default User;