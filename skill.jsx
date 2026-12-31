import { useState } from "react";

function Skill() {

  const [category, setCategory] = useState("Frontend");

  const frontend = [
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "JavaScript", icon: "🟨" },
    { name: "React", icon: "⚛️" }
  ];

  const backend = [
    { name: "Java", icon: "☕" },
    { name: "PostgreSQL", icon: "🐘" },
    { name: "Spring Boot", icon: "🍃" },
    { name: "Spring Data JPA", icon: "🔧" }
  ];

  const skills = category === "Frontend"
    ? frontend
    : backend;

  return (
    <section className="page skill">

      <h1 className="section-title">
        My <span>Skills</span>
      </h1>

      <div className="skill-buttons">

        <button
          className={category === "Frontend" ? "active" : ""}
          onClick={() => setCategory("Frontend")}
        >
          Frontend
        </button>

        <button
          className={category === "Backend" ? "active" : ""}
          onClick={() => setCategory("Backend")}
        >
          Backend
        </button>

      </div>

      <div className="skill-container">

        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <h1>{skill.icon}</h1>
            <h3>{skill.name}</h3>
          </div>
        ))}

      </div>

      <div className="business-text">
        <h2>Business Understanding</h2>

        <p>
          I understand business requirements and can
          develop software solutions that provide
          value to businesses and customers.
        </p>
      </div>

    </section>
  );
}

export default Skill;