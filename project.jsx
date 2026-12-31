function Project() {
  return (
    <section className="page project">

      <h1 className="section-title">
        My <span>Projects</span>
      </h1>

      <div className="project-container">

        <div className="project-card">

          <img
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600"
            alt="MOI Software GT Studio"
          />

          <h2>MOI Software GT Studio</h2>

          <p>
            A software project focused on managing
            business operations and providing useful
            digital solutions.
          </p>

          <p>
            Technologies: React, Java, PostgreSQL
          </p>

        </div>

        <div className="project-card">

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"
            alt="My Software"
          />

          <h2>My Software</h2>

          <p>
            A custom software solution designed
            to support business requirements
            and improve daily operations.
          </p>

          <p>
            Technologies: Java, React, JavaScript
          </p>

        </div>

      </div>

    </section>
  );
}

export default Project;